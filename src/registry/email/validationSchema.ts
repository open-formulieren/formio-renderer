import type {EmailComponentSchema} from '@open-formulieren/types';
import {z} from 'zod';

import type {GetValidationSchema} from '@/registry/types';
import {buildEmailValidationSchema} from '@/validationSchemas/email';
import {buildRequiredMessage} from '@/validationSchemas/errorMessages';

const getValidationSchema: GetValidationSchema<EmailComponentSchema> = (
  componentDefinition,
  {intl, validatePlugins}
) => {
  const {key, validate = {}, multiple, errors, label} = componentDefinition;
  const {required, plugins = []} = validate;

  let baseSchema: z.ZodType = buildEmailValidationSchema(intl, label, errors?.required);
  if (!required) {
    baseSchema = z.optional(baseSchema);
  }

  // normalize empty-ish values like `null`, `undefined`, `''`` to undefined
  let schema: z.ZodType = z.preprocess(val => (val === '' ? undefined : val), baseSchema);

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
