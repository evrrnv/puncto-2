import { useState } from 'react';

import { Button } from '../Button/Button';

import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from './Drawer';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Components/Drawer',
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj;

const DefaultComponent = () => {
  const [open, setOpen] = useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button variant="default" onClick={() => setOpen(true)}>
          Open Drawer
        </Button>
      </DrawerTrigger>

      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Manage Account</DrawerTitle>
          <DrawerDescription>
            Make changes to your account here. Click save when you&apos;re done.
          </DrawerDescription>
        </DrawerHeader>

        <div className="px-4 py-2 space-y-2">
          <p className="text-sm">
            You can place your form or any content here.
          </p>
        </div>

        <DrawerFooter>
          <Button variant="default" onClick={() => setOpen(false)}>
            Save
          </Button>
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

export const Default: Story = {
  render: () => <DefaultComponent />,
};
