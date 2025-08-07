import { Chip } from './Chip';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Chip> = {
  title: 'Components/Chip',
  component: Chip,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['outline', 'success', 'warning', 'error', 'info', 'gray'],
    },
    children: {
      control: 'text',
    },
  },
  args: {
    variant: 'outline',
    children: 'Chip',
  },
};

export default meta;
type Story = StoryObj<typeof Chip>;

export const Default: Story = {};

export const Green: Story = {
  args: {
    variant: 'success',
    children: 'Success',
  },
};

export const Red: Story = {
  args: {
    variant: 'error',
    children: 'Error',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline',
  },
};
