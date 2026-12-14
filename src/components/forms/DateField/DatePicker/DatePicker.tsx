import type {DateValue} from '@open-formulieren/types/dist/components/date';
import {Textbox} from '@utrecht/textbox-react';
import {clsx} from 'clsx';
import {formatISO, parseISO} from 'date-fns';
import {useField, useFormikContext} from 'formik';
import {useId, useState} from 'react';
import {useIntl} from 'react-intl';
import type {IntlShape} from 'react-intl';

import {DatePicker, DatePickerRoot, DatePickerTrigger} from '@/components/forms/DatePicker';
import type DatePickerCalendar from '@/components/forms/DatePickerCalendar';
import Label from '@/components/forms/Label';
import Tooltip from '@/components/forms/Tooltip';

import {useDateLocaleMeta} from '../hooks';
import {PART_PLACEHOLDERS} from '../messages';
import {getBestInitialDate, parseDate} from '../utils';
import './DatePicker.scss';

interface DatePickerFieldProps {
  /**
   * The name of the form field/input, used to set/track the field value in the form state.
   */
  name: string;
  /**
   * The (accessible) label for the field - anything that can be rendered.
   *
   * You must always provide a label to ensure the field is accessible to users of
   * assistive technologies.
   */
  label: React.ReactNode;
  /**
   * Optional description element, displayed below the label if provided.
   */
  description?: React.ReactNode;
  /**
   * Optional error message element, displayed below the label/above the input, if
   * provided.
   */
  errorMessage?: React.ReactNode;
  /**
   * Optional tooltip to provide additional information that is not crucial but may
   * assist users in filling out the field correctly.
   */
  tooltip?: React.ReactNode;
  /**
   * Required fields get additional markup/styling to indicate this validation requirement.
   */
  isRequired?: boolean;
  /**
   * Readonly fields get marked as such in an accessible manner.
   */
  isReadOnly?: boolean;
  'aria-describedby'?: string;
  /**
   * Dates before this value will be unavailable for selection.
   */
  minDate?: Date;
  /**
   * Dates after this value will be unavailable for selection.
   */
  maxDate?: Date;
  /**
   * An array of ISO-8601 (YYYY-MM-DD) date strings, representing not-available dates.
   */
  disabledDates?: string[];
  /**
   * Show/hide the weekend.
   *
   * By default this is enabled/shown.
   */
  displayWeekend?: boolean;
  /**
   * Show/hide year navigation buttons.
   *
   * By default this is enabled/shown.
   */
  displayYearNavigation?: boolean;
  /**
   * Marker to signal this field is used in a multi-value field parent, which requires
   * some special attention w/r to validation errors.
   */
  isMultiValue?: boolean;
  /**
   * Slot for content placed after the input element, typically used for the multi
   * value field controls.
   */
  afterInput?: React.ReactNode;
}

const formatTextboxValue = (value: DateValue, intl: IntlShape): string => {
  if (!value) return '';
  if (!parseDate(value)) {
    // The value is not a valid date, so display it as is.
    return value;
  }
  return intl.formatDate(value, {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  });
};

/**
 * Implements a form field to select dates.
 *
 * For accessibility reasons, there should always be a text field allowing users to
 * manually type in the date. However, when the field is focused, this toggles the
 * calendar where a date can be selected using a pointer device.
 *
 * TODO: on mobile devices, use the native date picker?
 */
const DatePickerField: React.FC<DatePickerFieldProps> = ({
  name,
  label,
  description,
  errorMessage,
  tooltip,
  isRequired,
  isReadOnly,
  'aria-describedby': ariaDescribedBy,
  minDate,
  maxDate,
  disabledDates,
  displayWeekend,
  displayYearNavigation,
  isMultiValue,
  afterInput,
}) => {
  const id = useId();
  const intl = useIntl();
  const {validateField} = useFormikContext();
  const [{value, onBlur, onChange}, {error, touched}, {setTouched, setValue}] =
    useField<DateValue>(name);
  const dateLocaleMeta = useDateLocaleMeta();

  const [manualInput, setManualInput] = useState<string | null>(null);
  const textboxValue = manualInput ?? formatTextboxValue(value, intl);

  const placeholderMap = {
    day: intl.formatMessage(PART_PLACEHOLDERS.day),
    month: intl.formatMessage(PART_PLACEHOLDERS.month),
    year: intl.formatMessage(PART_PLACEHOLDERS.year),
  };
  const placeholder = dateLocaleMeta.partsOrder
    .map(part => placeholderMap[part])
    .join(dateLocaleMeta.separator);

  // Value could be anything, but we only try to parse as an ISO-8601 string, because this is what
  // we set to the field on blur if the date was correctly parsed using the locale meta. If it was
  // successfully parsed into a date object, format it according to the locale and use as the
  // textbox value. Otherwise, just use the field value directly.
  const currentDate = parseDate(value);

  const calendarEvents: React.ComponentProps<typeof DatePickerCalendar>['events'] = disabledDates
    ? disabledDates.map(date => ({
        date: date,
        emphasis: false,
        selected: false,
        disabled: true,
      }))
    : undefined;

  return (
    <>
      <Label
        id={id}
        isRequired={isRequired}
        isDisabled={isReadOnly}
        tooltip={tooltip ? <Tooltip>{tooltip}</Tooltip> : undefined}
      >
        {label}
      </Label>

      {description && <div className="utrecht-form-field__description">{description}</div>}
      {errorMessage && <div className="utrecht-form-field__error-message">{errorMessage}</div>}

      <DatePickerRoot onOpen={() => setTouched(true)} onFocusOut={() => validateField(name)}>
        {({refs, setIsOpen}) => (
          <>
            <div
              className={clsx('utrecht-form-field__input', {
                'openforms-multifield__input-container': isMultiValue,
              })}
            >
              <div className="openforms-datepicker-textbox">
                <Textbox
                  ref={refs.setPositionReference}
                  name={name}
                  value={textboxValue}
                  onChange={event => {
                    onChange(event);
                    setManualInput(event.target.value);

                    // Attempt to create a date object using the locale meta. If we were
                    // able to create a date object, format it to an ISO-8601 string and
                    // set it as the field value.
                    const date = parseDate(event.target.value, dateLocaleMeta);
                    if (date) {
                      setValue(formatISO(date, {representation: 'date'}));
                    }
                  }}
                  onBlur={event => {
                    const value = event.target.value;
                    // Attempt to create a date object using the locale meta
                    const date = parseDate(value, dateLocaleMeta);
                    // If we were able to create a date object, format it to an ISO-8601 string and set it
                    // as the field value. Otherwise, just set the entered value to the field directly.
                    // It's up to the validation libraries to check it.
                    const newValue = date ? formatISO(date, {representation: 'date'}) : value;
                    setValue(newValue);
                    setManualInput(null);
                    onBlur(event);
                  }}
                  className="utrecht-textbox--openforms"
                  id={id}
                  readOnly={isReadOnly}
                  invalid={touched && !!error}
                  aria-describedby={ariaDescribedBy}
                  placeholder={placeholder}
                  autoComplete="off"
                />
                <DatePickerTrigger
                  className="openforms-datepicker-textbox__calendar-toggle"
                  disabled={isReadOnly}
                />
              </div>
              {afterInput}
            </div>
            <DatePicker
              onCalendarClick={async selectedDate => {
                const date = parseISO(selectedDate);
                setValue(formatISO(date, {representation: 'date'}));

                await setTouched(true);
                await validateField(name);
                setIsOpen(false);
              }}
              currentDate={currentDate ?? getBestInitialDate(minDate, maxDate)}
              minDate={minDate}
              maxDate={maxDate}
              displayWeekend={displayWeekend}
              displayYearNavigation={displayYearNavigation}
              events={calendarEvents}
            />
          </>
        )}
      </DatePickerRoot>
    </>
  );
};

export default DatePickerField;
