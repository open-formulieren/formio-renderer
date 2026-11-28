import type {SelectComponentSchema} from '@open-formulieren/types';
import {z} from 'zod';

import type {GetValidationSchema} from '@/registry/types';
import {buildRequiredMessage, requiredError} from '@/validationSchemas/errorMessages';

const getValidationSchema: GetValidationSchema<SelectComponentSchema> = (
  componentDefinition,
  {intl, validatePlugins}
) => {
  const {
    key,
    validate = {},
    multiple = false,
    data: {values: options},
    errors,
    label,
  } = componentDefinition;
  const {required, plugins = []} = validate;

  const enumMembers = options.map(({value}) => value);
  if (enumMembers.length === 0) return {[key]: z.never()};

  // z.enum requires a non empty array in its types
  const [head, ...rest] = enumMembers;
  const optionsSchema = z.enum([head, ...rest]);
  // schema for the bare string base for the option, used for `required` validation
  const baseSchema = z.string(
    requiredError(errors?.required || buildRequiredMessage(intl, {fieldLabel: label}))
  );
  // apply enum/options validation on top of the base schema. If the field is not
  // required, we must allow the undefined option (result of pre-processing for null and
  // empty strings)
  const innerSchema = required
    ? baseSchema.pipe(optionsSchema)
    : baseSchema.optional().pipe(optionsSchema.optional());

  // transform all empty-ish values (null, undefined, empty string) into `undefined` to
  // signal it's empty.
  let schema: z.ZodType = z.preprocess(
    val => (val == null || val === '' ? undefined : val),
    innerSchema
  );

  if (plugins.length) {
    schema = schema.superRefine(async (val, ctx) => {
      const message = await validatePlugins(plugins, val);
      if (!message) return;
      ctx.addIssue({
        code: 'custom',
        message: message,
      });
    });
  }

  if (multiple) {
    let arraySchema = z.array(schema);
    if (required) {
      arraySchema = arraySchema.min(1, {
        message: errors?.required || buildRequiredMessage(intl, {fieldLabel: label}),
      });
    }
    schema = arraySchema;
  }

  return {[key]: schema};
};

export default getValidationSchema;
