import { Textarea, TextareaProps } from './Textarea';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<TextareaProps> = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: {
    label: 'Description',
    placeholder: 'Enter your text here…',
    error: undefined,
    disabled: false,
    rows: 4,
    value: undefined,
    defaultValue: undefined,
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Floating label text shown above the textarea.',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text when empty and not focused.',
    },
    error: {
      control: 'text',
      description:
        'Error message; when provided, highlights border and label in red.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the textarea.',
    },
    fixedHeight: {
      control: 'boolean',
      description: 'Force a fixed h-10 height (ignores rows/min-height).',
    },
    rows: {
      control: { type: 'number', min: 1 },
      description:
        'Number of visible text lines (if set, overrides min-height).',
    },
    value: {
      control: 'text',
      description: 'Controlled value. Overrides defaultValue if set.',
    },
    defaultValue: {
      control: 'text',
      description: 'Initial (uncontrolled) value.',
    },
    className: {
      control: 'text',
      description: 'Additional classes for the `<textarea>` element.',
    },
  },
};

export default meta;
type Story = StoryObj<TextareaProps>;

export const Default: Story = {
  name: 'Default',
  args: {
    label: 'Comments',
    placeholder: 'Write your comments…',
  },
};

export const WithDefaultValue: Story = {
  name: 'With Default Value',
  args: {
    label: 'Bio',
    defaultValue: 'This is an uncontrolled textarea with a default value.',
  },
};

export const ControlledValue: Story = {
  name: 'Controlled Value',
  args: {
    label: 'Notes',
    value: 'This textarea is controlled via the `value` prop.',
    readOnly: true,
  },
};

export const ErrorState: Story = {
  name: 'Error State',
  args: {
    label: 'Feedback',
    placeholder: 'Anything to share?',
    error: 'This field is required.',
  },
};

export const Disabled: Story = {
  name: 'Disabled',
  args: {
    label: 'Remarks',
    placeholder: 'Disabled textarea',
    disabled: true,
  },
};

export const NoPlaceholderOrValue: Story = {
  name: 'No Placeholder or Value',
  args: {
    label: 'Empty',
    placeholder: undefined,
    value: undefined,
    defaultValue: undefined,
  },
};

export const WithRows: Story = {
  name: 'With Rows',
  args: {
    label: 'Bio',
    rows: 6,
  },
};

export const FixedHeight: Story = {
  name: 'Fixed Height (h-10)',
  args: {
    label: 'Short Note',
    fixedHeight: true,
  },
};
