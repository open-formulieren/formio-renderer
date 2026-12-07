import type {DateComponentSchema} from '@open-formulieren/types';
import type {DateValue} from '@open-formulieren/types/dist/components/date';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {expect, fn, userEvent, within} from 'storybook/test';

import type {FormioFormProps} from '@/components/FormioForm';
import {renderComponentInForm} from '@/registry/storybook-helpers';
import {withFormik, withMockDate} from '@/sb-decorators';

import {FormioDate} from './';
import ValueDisplay from './ValueDisplay';

export default {
  title: 'Component registry / custom / date',
  component: FormioDate,
  decorators: [withFormik],
} satisfies Meta<typeof FormioDate>;

type Story = StoryObj<typeof FormioDate>;

export const MinimalConfigurationInputGroup: Story = {
  args: {
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'inputGroup'},
    } satisfies DateComponentSchema,
  },
  parameters: {
    formik: {
      initialValues: {
        my: {
          date: null,
        },
      },
    },
  },
};

export const MinimalConfigurationDatePicker: Story = {
  args: {
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'datePicker'},
    } satisfies DateComponentSchema,
  },
  parameters: {
    formik: {
      initialValues: {
        my: {
          date: null,
        },
      },
    },
  },
};

export const WithFAQItems: Story = {
  args: {
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      faqItems: [
        {
          id: '0',
          label: 'How do I fill in this field?',
          content: 'The values required to fill out this field can be retrieved from XYZ.',
        },
        {
          id: '1',
          label: 'Is this field applicable to me?',
          content: 'This field is applicable if you are XYZ.',
        },
      ],
      openForms: {translations: {}, widget: 'inputGroup'},
    } satisfies DateComponentSchema,
  },
  parameters: {
    formik: {
      initialValues: {
        my: {
          date: null,
        },
      },
    },
  },
};

export const WithTooltipInputGroup: Story = {
  args: {
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      tooltip: 'Surprise!',
      description: 'A description',
      openForms: {translations: {}, widget: 'inputGroup'},
    } satisfies DateComponentSchema,
  },
  parameters: {
    formik: {
      initialValues: {
        my: {
          date: null,
        },
      },
    },
  },
};

export const WithTooltipDatePicker: Story = {
  args: {
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      tooltip: 'Surprise!',
      description: 'A description',
      openForms: {translations: {}, widget: 'datePicker'},
    } satisfies DateComponentSchema,
  },
  parameters: {
    formik: {
      initialValues: {
        my: {
          date: null,
        },
      },
    },
  },
};

export const MultipleInputGroup: Story = {
  args: {
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'inputGroup'},
      multiple: true,
    } satisfies DateComponentSchema,
  },
  parameters: {
    formik: {
      initialValues: {
        my: {
          date: ['2025-10-23', '2000-01-01'],
        },
      },
    },
  },
};

export const MultipleInputGroupAutofocus: Story = {
  args: {
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'inputGroup'},
      multiple: true,
    } satisfies DateComponentSchema,
  },
  parameters: {
    formik: {
      initialValues: {
        my: {
          date: ['2025-10-23'],
        },
      },
    },
  },
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', {name: 'Add another'}));
    const secondItem = canvas.getByRole('group', {name: 'Your date 2'});
    expect(secondItem).toBeVisible();
    const monthInput = within(secondItem).getByLabelText('Month');
    expect(monthInput).toHaveFocus();
  },
};

export const MultipleInputGroupReadOnly: Story = {
  args: {
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'inputGroup'},
      multiple: true,
      disabled: true,
    } satisfies DateComponentSchema,
  },
  parameters: {
    formik: {
      initialValues: {
        my: {
          date: ['2025-10-23', '2000-01-01'],
        },
      },
    },
  },
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);

    const textboxes = canvas.getAllByRole('textbox');
    for (const textbox of textboxes) {
      expect(textbox).toBeVisible();
      expect(textbox).not.toBeDisabled();
      expect(textbox).toHaveAttribute('readonly');
    }
  },
};

export const MultipleDatePicker: Story = {
  args: {
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'datePicker'},
      multiple: true,
    } satisfies DateComponentSchema,
  },
  parameters: {
    formik: {
      initialValues: {
        my: {
          date: ['2025-10-23', '2000-01-01'],
        },
      },
    },
  },
};

export const MultipleDatePickerReadOnly: Story = {
  args: {
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'datePicker'},
      multiple: true,
      disabled: true,
    } satisfies DateComponentSchema,
  },
  parameters: {
    formik: {
      initialValues: {
        my: {
          date: ['2025-10-23', '2000-01-01'],
        },
      },
    },
  },
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);

    const textboxes = canvas.getAllByRole('textbox');
    for (const textbox of textboxes) {
      expect(textbox).toBeVisible();
      expect(textbox).not.toBeDisabled();
      expect(textbox).toHaveAttribute('readonly');
    }
  },
};

interface ValidationStoryArgs {
  componentDefinition: DateComponentSchema;
  onSubmit: FormioFormProps['onSubmit'];
}

type ValidationStory = StoryObj<ValidationStoryArgs>;

const BaseValidationStory: ValidationStory = {
  render: renderComponentInForm,
  parameters: {
    formik: {
      disable: true,
    },
  },
};

export const ValidateRequiredInputGroup: ValidationStory = {
  ...BaseValidationStory,
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'inputGroup'},
      validate: {
        required: true,
      },
    },
  },
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);

    const yearInput = canvas.getByLabelText('Year');
    expect(yearInput).toBeVisible();

    await userEvent.click(canvas.getByRole('button', {name: 'Submit'}));
    expect(
      await canvas.findByText('The required field Your date must be filled in.')
    ).toBeVisible();
  },
};

export const ValidateRequiredInputGroupWithCustomErrorMessage: ValidationStory = {
  ...BaseValidationStory,
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'inputGroup'},
      validate: {
        required: true,
      },
      errors: {required: 'Custom error message for required'},
    },
  },
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', {name: 'Submit'}));
    expect(await canvas.findByText('Custom error message for required')).toBeVisible();
  },
};

export const ValidateRequiredDatePicker: ValidationStory = {
  ...BaseValidationStory,
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'datePicker'},
      validate: {
        required: true,
      },
    },
  },
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', {name: 'Submit'}));
    expect(
      await canvas.findByText('The required field Your date must be filled in.')
    ).toBeVisible();
  },
};

export const InvalidDateInputGroup: ValidationStory = {
  ...BaseValidationStory,
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'inputGroup'},
      validate: {
        required: false,
      },
    },
  },
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);

    const monthInput = canvas.getByLabelText('Month');
    await userEvent.type(monthInput, '13');

    const dayInput = canvas.getByLabelText('Day');
    await userEvent.type(dayInput, '8');

    const yearInput = canvas.getByLabelText('Year');
    await userEvent.type(yearInput, '2000');

    await userEvent.click(canvas.getByRole('button', {name: 'Submit'}));
    expect(
      await canvas.findByText('The date must be in a valid format (e.g., 10/30/2025).')
    ).toBeVisible();

    expect(monthInput).toHaveDisplayValue('13');
    expect(dayInput).toHaveDisplayValue('8');
    expect(yearInput).toHaveDisplayValue('2000');
  },
};

export const InvalidDateInputGroupWithCustomErrorMessage: ValidationStory = {
  ...BaseValidationStory,
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'inputGroup'},
      validate: {
        required: false,
      },
      errors: {invalid_date: 'Custom error message for invalid date'},
    },
  },
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);

    const monthInput = canvas.getByLabelText('Month');
    await userEvent.type(monthInput, '13');

    const dayInput = canvas.getByLabelText('Day');
    await userEvent.type(dayInput, '8');

    const yearInput = canvas.getByLabelText('Year');
    await userEvent.type(yearInput, '2000');

    await userEvent.click(canvas.getByRole('button', {name: 'Submit'}));
    expect(await canvas.findByText('Custom error message for invalid date')).toBeVisible();
  },
};

export const InvalidDateDatePicker: ValidationStory = {
  ...BaseValidationStory,
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'datePicker'},
      validate: {
        required: false,
      },
    },
  },
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);

    const date = canvas.getByLabelText('Your date');
    await userEvent.type(date, '13/32/2000');

    await userEvent.click(canvas.getByRole('button', {name: 'Submit'}));
    expect(
      await canvas.findByText('The date must be in a valid format (e.g., 10/30/2025).')
    ).toBeVisible();

    expect(date).toHaveDisplayValue('13/32/2000');
  },
};

export const MinMaxValidationInputGroup: ValidationStory = {
  ...BaseValidationStory,
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'inputGroup'},
      datePicker: {
        minDate: '2025-09-05',
        maxDate: '2025-09-10',
      },
    },
  },
  play: async ({canvasElement, step, args}) => {
    const canvas = within(canvasElement);
    const monthInput = canvas.getByLabelText('Month');
    const dayInput = canvas.getByLabelText('Day');
    const yearInput = canvas.getByLabelText('Year');
    const button = canvas.getByRole('button', {name: 'Submit'});

    await userEvent.type(monthInput, '9');
    await userEvent.type(yearInput, '2025');

    await step('Date before date range', async () => {
      await userEvent.type(dayInput, '4');

      await userEvent.click(button);
      expect(await canvas.findByText(/The date must be later than or equal to/)).toBeVisible();
      expect(args.onSubmit).not.toHaveBeenCalled();
    });

    await step('Date between in date range', async () => {
      await userEvent.clear(dayInput);
      await userEvent.type(dayInput, '8');

      await userEvent.click(button);
      expect(
        canvas.queryByText('The date must be in a valid format (e.g., 10/30/2025).')
      ).not.toBeInTheDocument();
      expect(args.onSubmit).toHaveBeenCalledWith({my: {date: '2025-09-08'}});
    });

    await step('Date after date range', async () => {
      await userEvent.clear(dayInput);
      await userEvent.type(dayInput, '15');

      await userEvent.click(button);
      expect(await canvas.findByText(/The date must be earlier than or equal to/)).toBeVisible();
      // Still should have only been called once with the valid date from the previous step
      expect(args.onSubmit).toHaveBeenCalledWith({my: {date: '2025-09-08'}});
    });
  },
};

export const MinMaxValidationInputGroupWithCustomErrorMessage: ValidationStory = {
  ...BaseValidationStory,
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'inputGroup'},
      errors: {minDate: 'Custom error for min date', maxDate: 'Custom error for max date'},
      datePicker: {
        minDate: '2025-09-05',
        maxDate: '2025-09-10',
      },
    },
  },
  play: async ({canvasElement, step}) => {
    const canvas = within(canvasElement);
    const monthInput = canvas.getByLabelText('Month');
    const dayInput = canvas.getByLabelText('Day');
    const yearInput = canvas.getByLabelText('Year');
    const button = canvas.getByRole('button', {name: 'Submit'});

    await userEvent.type(monthInput, '9');
    await userEvent.type(yearInput, '2025');

    await step('Date before date range', async () => {
      await userEvent.type(dayInput, '4');

      await userEvent.click(button);
      expect(await canvas.findByText('Custom error for min date')).toBeVisible();
    });

    await step('Date after date range', async () => {
      await userEvent.clear(dayInput);
      await userEvent.type(dayInput, '11');

      await userEvent.click(button);
      expect(await canvas.findByText('Custom error for max date')).toBeVisible();
    });
  },
};

export const MinMaxValidationDatePicker: ValidationStory = {
  ...BaseValidationStory,
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'datePicker'},
      datePicker: {
        minDate: '2025-09-05',
        maxDate: '2025-09-10',
      },
    },
  },
  play: async ({canvasElement, step, args}) => {
    const canvas = within(canvasElement);
    const date = canvas.getByLabelText('Your date');
    const button = canvas.getByRole('button', {name: 'Submit'});

    await step('Date before date range', async () => {
      await userEvent.type(date, '9/4/2025');

      await userEvent.click(button);
      expect(await canvas.findByText(/The date must be later than or equal to/)).toBeVisible();
      expect(args.onSubmit).not.toHaveBeenCalled();
    });

    await step('Date between in date range', async () => {
      await userEvent.clear(date);
      await userEvent.type(date, '9/8/2025');

      await userEvent.click(button);
      expect(canvas.queryByText(/The date must be in a valid format/)).not.toBeInTheDocument();
      expect(args.onSubmit).toHaveBeenCalledWith({my: {date: '2025-09-08'}});
    });

    await step('Date after date range', async () => {
      await userEvent.clear(date);
      await userEvent.type(date, '9/15/2025');

      await userEvent.click(button);
      expect(await canvas.findByText(/The date must be earlier than or equal to/)).toBeVisible();
      // Still should have only been called once with the valid date from the previous step
      expect(args.onSubmit).toHaveBeenCalledWith({my: {date: '2025-09-08'}});
    });
  },
};

export const MaxValidationWithIncludingDayDatePicker: ValidationStory = {
  ...BaseValidationStory,
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {
        translations: {},
        widget: 'datePicker',
        maxDate: {mode: 'past', includeToday: true},
      },
      datePicker: {
        minDate: '2025-09-05',
        maxDate: '2025-09-10',
      },
    },
  },
  play: async ({canvasElement, step, args}) => {
    const canvas = within(canvasElement);
    const date = canvas.getByLabelText('Your date');
    const button = canvas.getByRole('button', {name: 'Submit'});

    await step('Date between in date range', async () => {
      await userEvent.clear(date);
      await userEvent.type(date, '9/8/2025');

      await userEvent.click(button);
      expect(canvas.queryByText(/The date must be in a valid format/)).not.toBeInTheDocument();
      expect(args.onSubmit).toHaveBeenCalledWith({my: {date: '2025-09-08'}});
    });

    await step('Date exactly in max date', async () => {
      await userEvent.clear(date);
      await userEvent.type(date, '9/10/2025');

      await userEvent.click(button);
      expect(canvas.queryByText(/The date must be in a valid format/)).not.toBeInTheDocument();
      expect(args.onSubmit).toHaveBeenCalledWith({my: {date: '2025-09-10'}});
    });

    await step('Date after date range', async () => {
      await userEvent.clear(date);
      await userEvent.type(date, '9/11/2025');

      await userEvent.click(button);
      expect(await canvas.findByText(/The date must be earlier than or equal to/)).toBeVisible();
    });
  },
};

export const InvalidMultipleDateInputGroup: ValidationStory = {
  ...BaseValidationStory,
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'inputGroup'},
      validate: {
        required: false,
      },
      multiple: true,
    },
  },
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);

    const monthInput = canvas.getByLabelText('Month');
    await userEvent.type(monthInput, '13');

    const dayInput = canvas.getByLabelText('Day');
    await userEvent.type(dayInput, '8');

    const yearInput = canvas.getByLabelText('Year');
    await userEvent.type(yearInput, '2000');

    await userEvent.click(canvas.getByRole('button', {name: 'Submit'}));
    expect(
      await canvas.findByText('The date must be in a valid format (e.g., 10/30/2025).')
    ).toBeVisible();

    expect(monthInput).toHaveDisplayValue('13');
    expect(dayInput).toHaveDisplayValue('8');
    expect(yearInput).toHaveDisplayValue('2000');
  },
};

export const InvalidMultipleDateDatePicker: ValidationStory = {
  ...BaseValidationStory,
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'Your date',
      openForms: {translations: {}, widget: 'datePicker'},
      validate: {
        required: false,
      },
      multiple: true,
    },
  },
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);

    const date = await canvas.findByLabelText('Your date 1');
    await userEvent.type(date, '13/32/2000');

    await userEvent.click(canvas.getByRole('button', {name: 'Submit'}));
    expect(
      await canvas.findByText('The date must be in a valid format (e.g., 10/30/2025).')
    ).toBeVisible();

    expect(date).toHaveDisplayValue('13/32/2000');
  },
};

export const ValidateSelectedDatePicker: ValidationStory = {
  ...BaseValidationStory,
  decorators: [withMockDate],
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'date',
      type: 'date',
      key: 'date',
      label: 'Date',
      openForms: {translations: {}, widget: 'datePicker'},
      validate: {
        required: true,
      },
      multiple: false,
    },
  },
  parameters: {
    ...BaseValidationStory.parameters,
    mockDate: new Date('2026-04-23T12:00:00+02:00'),
  },
  play: async ({canvasElement, args}) => {
    const canvas = within(canvasElement);

    // Open calendar and select a date
    await userEvent.click(canvas.getByRole('button', {name: 'Toggle calendar'}));
    expect(await canvas.findByRole('dialog')).toBeVisible();
    await userEvent.click(await canvas.findByRole('button', {name: 'Friday 24 April 2026'}));

    // Date field should not be invalid
    const dateField = canvas.getByLabelText('Date');
    expect(dateField).not.toHaveAttribute('aria-invalid');
    expect(dateField).toHaveDisplayValue('4/24/2026');

    // Submit
    await userEvent.click(canvas.getByRole('button', {name: 'Submit'}));
    expect(args.onSubmit).toHaveBeenCalledWith({date: '2026-04-24'});
  },
};

export const ValidateSelectedWithInitialErrorDatePicker: ValidationStory = {
  ...BaseValidationStory,
  decorators: [withMockDate],
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'date',
      type: 'date',
      key: 'date',
      label: 'Date',
      openForms: {translations: {}, widget: 'datePicker'},
      validate: {
        required: true,
      },
      multiple: false,
    },
  },
  parameters: {
    ...BaseValidationStory.parameters,
    mockDate: new Date('2026-04-23T12:00:00+02:00'),
  },
  play: async ({canvasElement, args}) => {
    const canvas = within(canvasElement);

    // Create initial error by submitting with an empty (required) date field
    const submit = canvas.getByRole('button', {name: 'Submit'});
    await userEvent.click(submit);
    const dateField = canvas.getByLabelText('Date');
    expect(dateField).toHaveAttribute('aria-invalid');

    // Open calendar and select a date
    await userEvent.click(canvas.getByRole('button', {name: 'Toggle calendar'}));
    expect(await canvas.findByRole('dialog')).toBeVisible();
    await userEvent.click(await canvas.findByRole('button', {name: 'Friday 24 April 2026'}));

    // Date field should not be invalid
    expect(dateField).not.toHaveAttribute('aria-invalid');
    expect(dateField).toHaveDisplayValue('4/24/2026');

    // Submit
    await userEvent.click(submit);
    expect(args.onSubmit).toHaveBeenCalledWith({date: '2026-04-24'});
  },
};

export const ValidateTypedDatePicker: ValidationStory = {
  ...BaseValidationStory,
  args: {
    onSubmit: fn(),
    componentDefinition: {
      id: 'date',
      type: 'date',
      key: 'date',
      label: 'Date',
      openForms: {translations: {}, widget: 'datePicker'},
      validate: {
        required: true,
      },
      multiple: false,
    },
  },
  play: async ({canvasElement, args}) => {
    const canvas = within(canvasElement);

    // Type a date
    const date = await canvas.findByLabelText('Date');
    await userEvent.type(date, '4/23/2026');

    // Shift focus to the submit button by tabbing away - twice because the calendar icon will be
    // selected first.
    await userEvent.tab();
    await userEvent.tab();
    expect(date).not.toHaveAttribute('aria-invalid');
    const submit = canvas.getByRole('button', {name: 'Submit'});
    expect(submit).toHaveFocus();

    // Submit
    await userEvent.click(submit);
    expect(args.onSubmit).toHaveBeenCalledWith({date: '2026-04-23'});
  },
};

interface ValueDisplayStoryArgs {
  componentDefinition: DateComponentSchema;
  value: DateValue | DateValue[];
}

type ValueDisplayStory = StoryObj<ValueDisplayStoryArgs>;

const BaseValueDisplayStory: ValueDisplayStory = {
  render: args => <ValueDisplay {...args} />,
  parameters: {
    formik: {
      disable: true,
    },
  },
};

export const SingleValueDisplay: ValueDisplayStory = {
  ...BaseValueDisplayStory,
  args: {
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'A date field',
      openForms: {translations: {}, widget: 'inputGroup'},
      multiple: false,
    } satisfies DateComponentSchema,
    value: '1980-01-01',
  },
};

export const SingleEmptyValueDisplay: ValueDisplayStory = {
  ...BaseValueDisplayStory,
  args: {
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'A date field',
      openForms: {translations: {}, widget: 'inputGroup'},
      multiple: false,
    } satisfies DateComponentSchema,
    value: null,
  },
};

export const MultiValueDisplay: ValueDisplayStory = {
  ...BaseValueDisplayStory,
  args: {
    componentDefinition: {
      id: 'component1',
      type: 'date',
      key: 'my.date',
      label: 'A date field',
      openForms: {translations: {}, widget: 'inputGroup'},
      multiple: true,
    } satisfies DateComponentSchema,
    value: ['1980-01-01', null, '2025-03-21'],
  },
};
