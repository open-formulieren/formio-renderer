import type {IntlShape} from 'react-intl';
import {defineMessage} from 'react-intl';
import {z} from 'zod';

import {buildRequiredMessage} from './errorMessages';

const INVALID_EMAIL_ADDRESS_MESSAGE = defineMessage({
  description: 'Validation error for invalid email.',
  defaultMessage: 'Invalid email address.',
});

/**
 * Build a zod schema for email fields and centralize the validation error message
 * definitions.
 */
export const buildEmailValidationSchema = (
  intl: IntlShape,
  label: string,
  customRequiredMessage: string | undefined = undefined
): z.ZodEmail => {
  const requiredMessage = customRequiredMessage || buildRequiredMessage(intl, {fieldLabel: label});
  const invalidEmailMessage = intl.formatMessage(INVALID_EMAIL_ADDRESS_MESSAGE);
  return z.email({
    error: issue => {
      if (issue.code === 'invalid_format') return invalidEmailMessage;
      // other issues (wrong type) fall through to the default/global error map
      return issue.input === undefined ? requiredMessage : undefined;
    },
  });
};
