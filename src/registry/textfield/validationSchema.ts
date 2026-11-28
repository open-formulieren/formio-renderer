import type {TextFieldComponentSchema} from '@open-formulieren/types';
import {defineMessage} from 'react-intl';
import {z} from 'zod';

import type {GetValidationSchema} from '@/registry/types';
import {buildRequiredMessage, requiredError} from '@/validationSchemas/errorMessages';

const TEXTFIELD_MAX_LENGTH_MESSAGE = defineMessage({
  description: 'Validation error for TEXTFIELD that exceeds max length.',
  defaultMessage: 'There are too many characters provided.',
});

const TEXTFIELD_WRONG_PATTERN_MESSAGE = defineMessage({
  description: 'Validation error for TEXTFIELD that does not match the pattern.',
  defaultMessage: 'The submitted value does not match the pattern: {pattern}.',
});

const getValidationSchema: GetValidationSchema<TextFieldComponentSchema> = (
  componentDefinition,
  {intl, validatePlugins}
) => {
  const {key, validate = {}, multiple, errors, label} = componentDefinition;
  const {required, maxLength, pattern, plugins = []} = validate;

  let stringSchema = z.string(
    requiredError(errors?.required || buildRequiredMessage(intl, {fieldLabel: label}))
  );
  if (maxLength != undefined)
    stringSchema = stringSchema.max(maxLength, {
      message:
        errors?.maxLength || intl.formatMessage(TEXTFIELD_MAX_LENGTH_MESSAGE, {field: label}),
    });

  if (pattern) {
    let normalizedPattern = pattern;
    // Formio implicitly adds the ^ and $ markers to consider the whole value
    if (!normalizedPattern.startsWith('^')) normalizedPattern = `^${normalizedPattern}`;
    if (!normalizedPattern.endsWith('$')) normalizedPattern = `${normalizedPattern}$`;
    stringSchema = stringSchema.regex(new RegExp(normalizedPattern), {
      message:
        errors?.pattern || intl.formatMessage(TEXTFIELD_WRONG_PATTERN_MESSAGE, {pattern: pattern}),
    });
  }

  let schema: z.ZodType = required ? stringSchema.min(1) : stringSchema.optional();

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
      arraySchema = arraySchema.min(
        1,
        errors?.required || buildRequiredMessage(intl, {fieldLabel: label})
      );
    }
    schema = arraySchema;
  }

  return {[key]: schema};
};

export default getValidationSchema;
