import type {PartnersComponentSchema} from '@open-formulieren/types';
import {isValid, parseISO, subDays, subYears} from 'date-fns';
import type {IntlShape} from 'react-intl';
import {defineMessage} from 'react-intl';
import {z} from 'zod';

import type {GetValidationSchema} from '@/registry/types';
import {buildBsnValidationSchema} from '@/validationSchemas/bsn';
import {buildRequiredMessage, requiredError} from '@/validationSchemas/errorMessages';

import {FIELD_LABELS} from './subFields';

const DATE_OF_BIRTH_MIN_DATE_MESSAGE = defineMessage({
  description: 'Validation error for partners.dateOfBirth that is after the minimum date.',
  defaultMessage: 'Date of birth must be within the last 120 years.',
});

const DATE_OF_BIRTH_MAX_DATE_MESSAGE = defineMessage({
  description: 'Validation error for partners.dateOfBirth that is after the maximum date.',
  defaultMessage: 'Date of birth cannot be in the future.',
});

const DATE_OF_BIRTH_INVALID_MESSAGE = defineMessage({
  description: 'Validation error for partners.dateOfBirth invalid format.',
  defaultMessage: 'The format of the date of birth is incorrect.',
});

const buildDateOfBirthSchema = (intl: IntlShape): z.ZodType => {
  const today = new Date();

  const minDate = subYears(today, 120);
  const maxDate = subDays(today, 1);

  const dateSchema = z.coerce
    .date<string>()
    .min(minDate, {message: intl.formatMessage(DATE_OF_BIRTH_MIN_DATE_MESSAGE)})
    .max(maxDate, {message: intl.formatMessage(DATE_OF_BIRTH_MAX_DATE_MESSAGE)});

  return z
    .string(
      requiredError(
        buildRequiredMessage(intl, {
          fieldLabel: intl.formatMessage(FIELD_LABELS.dateOfBirth),
        })
      )
    )
    .refine(
      value => {
        const parsed = parseISO(value);
        return isValid(parsed);
      },
      {message: intl.formatMessage(DATE_OF_BIRTH_INVALID_MESSAGE)}
    )
    .pipe(dateSchema);
};

/**
 * Partners component validation schema for validating partner component values.
 *
 * The partner component has some edge-cases that should be impossible, and therefore are
 * not covered in this validation schema. This includes:
 * - adding multiple partners manually
 * - combining manually added and server fetched partners
 * - having partners with the same bsn number
 */
const getValidationSchema: GetValidationSchema<PartnersComponentSchema> = (
  componentDefinition,
  {intl}
) => {
  const {key} = componentDefinition;

  // Define partners schema
  const partnersSchema = z.array(
    z.object({
      bsn: buildBsnValidationSchema(intl, intl.formatMessage(FIELD_LABELS.bsn)),
      initials: z.string().optional(),
      affixes: z.string().optional(),
      lastName: z
        .string({
          message: buildRequiredMessage(intl, {
            fieldLabel: intl.formatMessage(FIELD_LABELS.lastName),
          }),
        })
        .min(1),
      dateOfBirth: buildDateOfBirthSchema(intl),
      // _OF_INTERNAL_addedManually must either be true or undefined.
      _OF_INTERNAL_addedManually: z.literal<boolean>(true).optional(),
    })
  );

  return {[key]: partnersSchema};
};

export default getValidationSchema;
