import { Button } from '../Button/Button';

import { Popover, PopoverContent, PopoverTrigger } from './Popover';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Components/Popover',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Popover Title</h4>
          <p className="text-sm text-muted-foreground">
            This is some popover content. You can put anything here, like form
            fields or tooltips.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  ),
};
