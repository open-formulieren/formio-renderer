import type {AnyComponentSchema} from '@open-formulieren/types';
import {getIn, prepareDataForValidation, setIn} from 'formik';
import {useCallback, useRef} from 'react';
import {z} from 'zod';
import {ValidationError} from 'zod-formik-adapter';

import type {GetValidationSchemaContext} from '@/registry/types';

import type {JSONObject, JSONValue} from './types';

export type KeySchemaPair = [string, z.ZodType];

type SchemaTree = {
  [k: string]: z.ZodType | SchemaTree;
};

export type SchemaRecord = Record<string, z.ZodType>;

type ResolvedSchema = {
  schema: z.ZodType;
  path: string;
};

/**
 * Process key-value pairs where keys are Formio component keys that may have dots in
 * them and values are zod schemas.
 *
 * The keys are transformed into a tree structure that represents the shape of the
 * submission data, and for each leaf node the respective zod validation schema is
 * assigned. Finally, this tree is converted into a zod.object schema tree ready to use
 * as validator.
 */
export const composeValidationSchemas = (pairs: KeySchemaPair[]): z.ZodObject<z.ZodRawShape> => {
  // first, create a tree for all the nested keys that we can process to turn
  // into a recursive z.object for the matching schema.
  let completeTree: SchemaTree = {};
  for (const [key, nestedSchema] of pairs) {
    completeTree = setIn(completeTree, key, nestedSchema);
  }

  const createZodObject = (tree: SchemaTree): z.ZodObject<z.ZodRawShape> =>
    z.object(
      Object.entries(tree).reduce((acc: SchemaRecord, [key, value]) => {
        acc[key] = value instanceof z.ZodType ? value : createZodObject(value);
        return acc;
      }, {} satisfies SchemaRecord)
    );

  return createZodObject(completeTree);
};

/**
 * Build the ZOD validation schema (recursively) for the provided component definitions.
 */
export const buildValidationSchema = (
  components: AnyComponentSchema[],
  context: GetValidationSchemaContext
): z.ZodObject<z.ZodRawShape> => {
  // visit all components and ask them to produce their validation schema. Merge all that
  // into a single object and finally compose the deep zod validation schema.

  // Note that we can directly convert this to a zod object, since keys may have dots
  // in them that creates levels of nesting.
  const allSchemas = components.reduce((acc: SchemaRecord, componentDefinition) => {
    const getValidationSchema = context.getRegistryEntry(componentDefinition)?.getValidationSchema;
    if (getValidationSchema !== undefined) {
      const schemaRecord = getValidationSchema(componentDefinition, context);
      acc = {...acc, ...schemaRecord};
    }
    return acc;
  }, {} satisfies SchemaRecord);
  const composedSchema = composeValidationSchemas(Object.entries(allSchemas));
  return composedSchema;
};

// The parsed output is never used, we only care about validation issues.
type Schema = z.ZodType;

/**
 * Validate an object against a Zod validation schema.
 *
 * @throws ValidationError if the object does not conform to the validation schema.
 */
export const validate = async <T = JSONObject>(schema: Schema, obj: T): Promise<void> => {
  const result = await schema.safeParseAsync(obj);
  if (result.success) return;

  // transform into validation error
  const error = new ValidationError(result.error.message);
  error.inner = result.error.issues.map(err => ({
    message: err.message,
    path: err.path.join('.'),
  }));
  throw error;
};

export interface UseValidationSchema {
  /**
   * Setter to update the validation schema to use in the validate call.
   *
   * It is guaranteed to have a stable identity.
   */
  setSchema: (newSchema: Schema) => void;
  /**
   * Validation callback to pass to Formik's `validationSchema` prop. Throws
   * zod-formik-adapter's ValidationError when there are schema parsing errors.
   *
   * It is guaranteed to have a stable identity.
   */
  validate: (obj: JSONObject) => Promise<void>;
  /**
   * Validation callback to pass to Formik's `validationSchema` prop, along with the
   * current field path and the whole object. Throws zod-formik-adapter's ValidationError
   * when there are schema parsing errors.
   */
  validateAt: (path: string, obj: JSONObject) => Promise<void>;
}

export const useValidationSchema = (schema: Schema): UseValidationSchema => {
  // the ref itself is stable, so using it in useCallback dependencies makes those
  // callbacks stable identities too.
  const ref = useRef<Schema>(schema);

  const setSchema = useCallback((newSchema: Schema) => (ref.current = newSchema), [ref]);
  const _validate = useCallback(
    async (obj: JSONObject): Promise<void> => await validate(ref.current, obj),
    [ref]
  );

  const _validateAt = useCallback(
    async (path: string, obj: JSONObject): Promise<void> => {
      // mimick Formik's internal validation hook - prepareDataForValidation is not
      // called for the validateAt branch
      const normalizedValues = prepareDataForValidation(obj);
      await validateAt(ref.current, path, normalizedValues);
    },
    [ref]
  );

  return {
    setSchema,
    validate: _validate,
    validateAt: _validateAt,
  };
};

export interface UseValidationSchemas {
  /**
   * Setter to update the validation schema to use in the validate call.
   *
   * It is guaranteed to have a stable identity.
   */
  setSchema: (index: number, newSchema: Schema) => void;
  /**
   * Validation callback to pass to Formik's `validationSchema` prop. Throws
   * zod-formik-adapter's ValidationError when there are schema parsing errors.
   *
   * It is guaranteed to have a stable identity.
   */
  validate: (index: number, obj: JSONObject) => Promise<void>;
  /**
   * Validation callback to pass to index prop, along with the current field path and
   * the whole object. Throws zod-formik-adapter's ValidationError when there are schema
   * parsing errors.
   */
  validateAt: (index: number, path: string, obj: JSONObject) => Promise<void>;
}

/**
 *  Given a Formik path, find the deepest corresponding Zod schema.
 */
export const getSchemaAtPath = (schema: Schema, path: string): ResolvedSchema | undefined => {
  const parts = path.split('.');
  let current = schema;
  let resolvedPath = '';

  for (const part of parts) {
    // formik knows about the deeper value, but we have reached the deepest known path
    // that we can validate (for example for `selectboxes.['123']` the Zod schema
    // validates selectboxes as a whole)
    if (!(current instanceof z.ZodObject)) {
      break;
    }

    const next = current.shape[part];

    // Formik's path goes deeper than the validation schema. Keep the deepest schema
    // that we successfully resolved.
    if (next === undefined) {
      break;
    }

    current = next;
    resolvedPath = resolvedPath ? `${resolvedPath}.${part}` : part;
  }

  if (!resolvedPath) {
    return undefined;
  }

  return {
    schema: current,
    path: resolvedPath,
  };
};

/**
 *  Given the complete Zod schema, a Formik field path, and the complete form values,
 *  validate only the relevant field.
 */
export const validateAt = async <T = JSONObject>(
  schema: Schema,
  path: string,
  obj: T
): Promise<void> => {
  const resolved = getSchemaAtPath(schema, path);

  // field-level validation for this path is not possible
  if (resolved === undefined) {
    return;
  }

  const {schema: fieldSchema, path: resolvedPath} = resolved;
  const value = getIn(obj, resolvedPath);

  const result = await fieldSchema.safeParseAsync(value);

  if (result.success) return;

  const allErrors = result.error.issues;
  const parentError = allErrors.find(err => err.path.length === 0);

  const error = new ValidationError(result.error.message);

  if (parentError) {
    error.inner = [
      {
        message: parentError.message,
        path: resolvedPath,
      },
    ];
  } else {
    error.inner = allErrors.map(err => ({
      message: err.message,
      path: resolvedPath + (err.path.length > 0 ? `.${err.path.join('.')}` : ''),
    }));
  }

  throw error;
};

/**
 * Multi-schema variant of useValidationSchema, suitable for edit grids/array values.
 */
export const useValidationSchemas = (schemas: Schema[]): UseValidationSchemas => {
  // the ref itself is stable, so using it in useCallback dependencies makes those
  // callbacks stable identities too.
  const ref = useRef<(Schema | undefined)[]>(schemas);

  const setSchema = useCallback(
    (index: number, newSchema: Schema) => (ref.current[index] = newSchema),
    [ref]
  );
  const _validate = useCallback(
    async (index: number, obj: JSONObject): Promise<void> => {
      const schema = ref.current[index];
      if (schema === undefined) {
        throw new Error(`No schema at index ${index} - this is likely a logical bug.`);
      }
      return await validate(schema, obj);
    },
    [ref]
  );

  const _validateAt = useCallback(
    async (index: number, path: string, obj: JSONObject): Promise<void> => {
      const schema = ref.current[index];

      if (schema === undefined) {
        throw new Error(`No schema at index ${index}`);
      }

      await validateAt(schema, path, obj);
    },
    [ref]
  );

  return {
    setSchema,
    validate: _validate,
    validateAt: _validateAt,
  };
};

/**
 * The result/outcome of a single plugin validation call.
 *
 * The result is either valid (i.e. the provided value is considered valid) or not
 * valid and reports back validation error messages.
 */
export type PluginValidationResult =
  | {
      valid: true;
      messages?: never;
    }
  | {
      valid: false;
      messages: string[];
    };

/**
 * The interface for async plugin validation.
 *
 * Callers of the formio-renderer need to provide an implementation conforming to
 * the specified call signature.
 */
export type ValidatePluginCallback = (
  plugin: string,
  value: JSONValue
) => Promise<PluginValidationResult>;

/**
 * Fallback implementation in case no callback is provided. It will always fail
 * validation to prevent accidentally letting through values that could possibly be
 * blocked by the specified validation plugins, which would otherwise silently pass.
 */
export const fallbackValidatePlugin: ValidatePluginCallback = async () => ({
  valid: false,
  messages: ['No validatePluginCallback provided.'],
});

/**
 * Call the specified validation plugins asynchronously with the provided field value.
 *
 * The value is considered valid as soon as one plugin considers it valid (OR-behaviour).
 *
 * @returns `undefined` if there are no validation issues, or a newline-separated string
 * containing the validation error(s).
 *
 * @todo Cache validation result?
 */
export const validatePlugins = async (
  validatePlugin: ValidatePluginCallback,
  plugins: string[],
  value: unknown
): Promise<string | undefined> => {
  // there's no point in validating empty (undefined, null, '') values, so skip that.
  if (!value) return undefined;

  // the value comes from the (JSON) form state and has been parsed by zod already
  const promises = plugins.map(plugin => validatePlugin(plugin, value as JSONValue));
  const results = await Promise.all(promises);
  const anyValid = results.some(result => result.valid);
  if (anyValid) return undefined;

  // Flatten the nested validation error message arrays into a list of strings and
  // join them together using line breaks.
  return results
    .map(result => (result.valid ? [] : result.messages))
    .flat(1)
    .join('\n');
};
