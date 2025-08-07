import { Input } from '../Input/Input';

import { Label } from './Label';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Label> = {
  title: 'Components/Label',
  component: Label,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
    },
    htmlFor: {
      control: 'text',
    },
  },
  args: {
    children: 'Your email',
    htmlFor: 'email',
  },
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = {
  render: (args) => (
    <div className="flex flex-col gap-2">
      <Label {...args} />
      <Input
        id={args.htmlFor}
        type="email"
        placeholder="you@example.com"
        className="border rounded px-2 py-1 text-sm"
      />
    </div>
  ),
};
