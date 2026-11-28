import type {CurrencyComponentSchema} from '@open-formulieren/types';
import {defineMessage} from 'react-intl';
import {z} from 'zod';

import type {GetValidationSchema} from '@/registry/types';
import {buildRequiredMessage, requiredError} from '@/validationSchemas/errorMessages';

const NUMBER_GREATER_THAN_MAX_MESSAGE = defineMessage({
  description: 'Validation error for number greater than maximum value.',
  defaultMessage: 'The value must be {max} or less.',
});

const NUMBER_LESS_THAN_MIN_MESSAGE = defineMessage({
  description: 'Validation error for number less than minimum value.',
  defaultMessage: 'The value must be {min} or greater.',
});

const getValidationSchema: GetValidationSchema<CurrencyComponentSchema> = (
  componentDefinition,
  {intl, validatePlugins}
) => {
  const {key, validate = {}, currency, errors, label} = componentDefinition;
  const {required, min, max, plugins = []} = validate;

  const numberFormat = new Intl.NumberFormat(intl.locale, {style: 'currency', currency});
  const maxFormatted = max && numberFormat.format(max);
  const minFormatted = min && numberFormat.format(min);

  let numberSchema = z.number(
    requiredError(errors?.required || buildRequiredMessage(intl, {fieldLabel: label}))
  );
  if (max != null)
    numberSchema = numberSchema.lte(max, {
      message:
        errors?.max || intl.formatMessage(NUMBER_GREATER_THAN_MAX_MESSAGE, {max: maxFormatted}),
    });
  if (min != null)
    numberSchema = numberSchema.gte(min, {
      message: errors?.min || intl.formatMessage(NUMBER_LESS_THAN_MIN_MESSAGE, {min: minFormatted}),
    });
  let schema: z.ZodType = required ? numberSchema : numberSchema.nullable().optional();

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

  // For numbers, a missing value is null, which doesn't trigger the required validation of zod,
  // so we set it to undefined manually
  schema = z.preprocess(value => (value === null && required ? undefined : value), schema);

  return {[key]: schema};
};

export default getValidationSchema;
