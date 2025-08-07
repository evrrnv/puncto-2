import { Loader2, Plus, Trash } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A button component built with Tailwind CSS using shadcn/ui variants.',
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  render: () => <Button>Click me</Button>,
};

export const Destructive: Story = {
  render: () => <Button variant="destructive">Delete</Button>,
};

export const Outline: Story = {
  render: () => <Button variant="outline">Outline</Button>,
};

export const Ghost: Story = {
  render: () => <Button variant="ghost">Ghost</Button>,
};

export const LinkVariant: Story = {
  render: () => <Button variant="link">Learn more</Button>,
};

export const Small: Story = {
  render: () => <Button size="sm">Small</Button>,
};

export const Large: Story = {
  render: () => <Button size="lg">Large</Button>,
};

export const IconOnly: Story = {
  render: () => (
    <Button size="icon" variant="ghost">
      <Trash className="h-4 w-4" />
    </Button>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <Button>
      <Plus className="mr-2 h-4 w-4" />
      Add Item
    </Button>
  ),
};

export const Loading: Story = {
  render: () => (
    <Button disabled>
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Loading...
    </Button>
  ),
};

export const AsChild: Story = {
  render: () => (
    <Button asChild>
      <Link href="/dashboard">Go to Dashboard</Link>
    </Button>
  ),
};
