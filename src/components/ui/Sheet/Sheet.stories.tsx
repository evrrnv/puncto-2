import { useState } from 'react';

import { Button } from '../Button/Button';

import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from './Sheet';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Components/Sheet',
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj;

const DefaultComponent = () => {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="default" onClick={() => setOpen(true)}>
          Open Sheet
        </Button>
      </SheetTrigger>

      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Manage Subscription</SheetTitle>
          <SheetDescription>
            Update your subscription plan and billing details here.
          </SheetDescription>
        </SheetHeader>

        <div className="px-4 py-6 text-sm">
          This is your editable sheet content area.
        </div>

        <SheetFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button variant="default" onClick={() => setOpen(false)}>
            Save
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export const Default: Story = {
  render: () => <DefaultComponent />,
};
