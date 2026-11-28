import type {PostcodeComponentSchema} from '@open-formulieren/types';
import {defineMessage} from 'react-intl';
import {z} from 'zod';

import type {GetValidationSchema} from '@/registry/types';
import {buildRequiredMessage, requiredError} from '@/validationSchemas/errorMessages';

const POSTCODE_PATTERN: PostcodeComponentSchema['validate']['pattern'] =
  '^[1-9][0-9]{3} ?(?!sa|sd|ss|SA|SD|SS)[a-zA-Z]{2}$';
const POSTCODE_REGEX = new RegExp(POSTCODE_PATTERN);

const POSTCODE_INVALID_MESSAGE = defineMessage({
  description: 'Validation error for postcode.',
  defaultMessage: 'The submitted value does not match the postcode pattern: 1234 AB',
});

const getValidationSchema: GetValidationSchema<PostcodeComponentSchema> = (
  componentDefinition,
  {intl, validatePlugins}
) => {
  const {key, validate, multiple, errors, label} = componentDefinition;
  const {required, plugins = []} = validate;

  let schema: z.ZodType = z
    .string(requiredError(errors?.required || buildRequiredMessage(intl, {fieldLabel: label})))
    .regex(POSTCODE_REGEX, {
      message: errors?.pattern || intl.formatMessage(POSTCODE_INVALID_MESSAGE),
    });
  if (!required) schema = schema.or(z.literal('')).optional();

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
