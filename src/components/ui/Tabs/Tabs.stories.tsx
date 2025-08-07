import { Tabs, TabsList, TabsTrigger, TabsContent } from './Tabs';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Components/Tabs',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="account" className="w-full max-w-md mx-auto">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <div className="p-4 bg-white">
          <h3 className="text-sm font-medium mb-2">Account Settings</h3>
          <p className="text-sm text-muted-foreground">
            Change your username, email, etc.
          </p>
        </div>
      </TabsContent>
      <TabsContent value="password">
        <div className="p-4 bg-white">
          <h3 className="text-sm font-medium mb-2">Password</h3>
          <p className="text-sm text-muted-foreground">
            Update your password here.
          </p>
        </div>
      </TabsContent>
      <TabsContent value="notifications">
        <div className="p-4 bg-white">
          <h3 className="text-sm font-medium mb-2">Notifications</h3>
          <p className="text-sm text-muted-foreground">
            Choose what notifications you receive.
          </p>
        </div>
      </TabsContent>
    </Tabs>
  ),
};
