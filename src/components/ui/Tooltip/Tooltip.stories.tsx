import { Button } from '../Button/Button';

import { Tooltip, TooltipTrigger, TooltipContent } from './Tooltip';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Components/Tooltip',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <div className="flex items-center justify-center h-40">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent side="top">Tooltip on top</TooltipContent>
      </Tooltip>
    </div>
  ),
};

export const DifferentSides: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-8 place-items-center h-80">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button>Top</Button>
        </TooltipTrigger>
        <TooltipContent side="top">Tooltip Top</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button>Right</Button>
        </TooltipTrigger>
        <TooltipContent side="right">Tooltip Right</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button>Bottom</Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Tooltip Bottom</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button>Left</Button>
        </TooltipTrigger>
        <TooltipContent side="left">Tooltip Left</TooltipContent>
      </Tooltip>
    </div>
  ),
};
