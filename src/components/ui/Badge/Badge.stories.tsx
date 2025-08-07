import { Mail } from 'lucide-react';

import { Button } from '@/components/ui/Button/Button';

import { Badge } from './Badge';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    content: { control: 'number' },
    max: { control: 'number' },
    variant: {
      control: 'select',
      options: [
        'default',
        'primary',
        'destructive',
        'success',
        'warning',
        'outline',
      ],
    },
    position: {
      control: 'select',
      options: ['top-right', 'top-left', 'bottom-right', 'bottom-left'],
    },
    showDot: { control: 'boolean' },
    invisible: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    content: 1,
    variant: 'primary',
    children: <Button variant="outline">Messages</Button>,
  },
};

export const MaxCap: Story = {
  args: {
    content: 100,
    max: 99,
    variant: 'primary',
    children: <Mail className="w-6 h-6" />,
  },
};

export const Dot: Story = {
  args: {
    showDot: true,
    variant: 'success',
    children: <Mail className="w-6 h-6" />,
  },
};

export const Outline: Story = {
  args: {
    content: 3,
    variant: 'outline',
    position: 'top-right',
    children: <Button variant="outline">Notifications</Button>,
  },
};

export const Hidden: Story = {
  args: {
    content: 12,
    invisible: true,
    children: <Button>Hidden</Button>,
  },
};
