import {defineMessage} from 'react-intl';
import type {IntlShape} from 'react-intl';
import type {z} from 'zod';

const REQUIRED_MESSAGE = defineMessage({
  description: `Validation error for required field.`,
  defaultMessage: `The required field {fieldLabel} must be filled in.`,
});

type RequiredMessageValues = {
  fieldLabel: string;
};

/**
 * Helper function to construct the 'field required' validation message with
 * type-checked interpolation variables.
 */
export const buildRequiredMessage = (intl: IntlShape, values: RequiredMessageValues) =>
  intl.formatMessage(REQUIRED_MESSAGE, values);

/**
 * Schema params to emit a custom message when the value is missing (`undefined`).
 *
 * Replacement for zod v3's `required_error` param. Other issues fall through to the
 * default/global error map.
 */
export const requiredError = (message: string) => ({
  error: ((issue: {input: unknown}) =>
    issue.input === undefined ? message : undefined) satisfies z.core.$ZodErrorMap,
});
