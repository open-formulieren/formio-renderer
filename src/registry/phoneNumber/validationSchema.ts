import type {PhoneNumberComponentSchema} from '@open-formulieren/types';
import {z} from 'zod';

import type {GetValidationSchema} from '@/registry/types';
import {buildRequiredMessage} from '@/validationSchemas/errorMessages';
import {buildPhoneNumberValidationSchema} from '@/validationSchemas/phoneNumber';

const getValidationSchema: GetValidationSchema<PhoneNumberComponentSchema> = (
  componentDefinition,
  {intl, validatePlugins}
) => {
  const {key, validate = {}, multiple, errors, label} = componentDefinition;
  const {required, pattern, plugins = []} = validate;

  // base phone number shape - a more narrow pattern can be specified in the form builder
  const baseSchema = buildPhoneNumberValidationSchema(
    intl,
    label,
    pattern,
    errors?.required,
    errors?.pattern
  );

  let schema: z.ZodType = required
    ? baseSchema.min(1, {
        message: errors?.required || buildRequiredMessage(intl, {fieldLabel: label}),
      })
    : baseSchema.optional().or(z.literal(''));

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
      arraySchema = arraySchema.min(1, {message: errors?.required});
    }
    schema = arraySchema;
  }

  return {[key]: schema};
};

export default getValidationSchema;
