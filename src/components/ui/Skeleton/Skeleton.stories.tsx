import { Skeleton } from './Skeleton';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  argTypes: {
    className: {
      control: 'text',
      description: 'Custom Tailwind classes for width, height, etc.',
    },
  },
  args: {
    className: 'w-full h-6',
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {};

export const AvatarPlaceholder: Story = {
  args: {
    className: 'w-12 h-12 rounded-full',
  },
};

export const CardPlaceholder: Story = {
  render: () => (
    <div className="space-y-4 w-full max-w-sm">
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
  ),
};
