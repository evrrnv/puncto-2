import { Progress } from './Progress';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Progress> = {
  title: 'Components/Progress',
  component: Progress,
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    max: { control: 'number' },
    variant: {
      control: 'select',
      options: ['default', 'primary', 'success', 'warning', 'destructive'],
    },
    height: {
      control: 'text',
      description: 'Custom height of the progress bar (e.g., "1rem", "4px")',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  args: {
    value: 45,
    variant: 'primary',
    height: '0.75rem',
  },
};

export const Success: Story = {
  args: {
    value: 80,
    variant: 'success',
    height: '1rem',
  },
};

export const Warning: Story = {
  args: {
    value: 60,
    variant: 'warning',
    height: '6px',
  },
};

export const Destructive: Story = {
  args: {
    value: 30,
    variant: 'destructive',
    height: '0.5rem',
  },
};
