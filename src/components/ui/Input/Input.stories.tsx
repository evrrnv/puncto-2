import { Input, InputProps } from './Input';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<InputProps> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    label: 'Name',
    placeholder: 'Enter your name',
    error: undefined,
    disabled: false,
    type: 'text',
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'The floating label text shown above the input.',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text shown inside the input when empty.',
    },
    error: {
      control: 'text',
      description:
        'Error message; when provided, the input border and label turn red.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the input.',
    },
    type: {
      control: {
        type: 'select',
        options: ['text', 'email', 'password', 'tel', 'number', 'url'],
      },
      description: 'HTML input type.',
    },
    className: {
      control: 'text',
      description: 'Additional classes to apply to the input element.',
    },
  },
};

export default meta;
type Story = StoryObj<InputProps>;

export const Default: Story = {
  name: 'Default',
  args: {
    label: 'Name',
    placeholder: 'Enter your name',
  },
};

export const WithValue: Story = {
  name: 'With Value',
  args: {
    label: 'Username',
    value: 'storybook_user',
    readOnly: true,
  },
};

export const WithError: Story = {
  name: 'With Error',
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    error: 'Invalid email address',
  },
};

export const Disabled: Story = {
  name: 'Disabled',
  args: {
    label: 'API Key',
    placeholder: '••••••••',
    disabled: true,
  },
};

export const Password: Story = {
  name: 'Password',
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
  },
};

export const NoPlaceholderOrValue: Story = {
  name: 'No Placeholder or Value',
  args: {
    label: 'First Name',
    placeholder: undefined,
    value: undefined,
  },
};
