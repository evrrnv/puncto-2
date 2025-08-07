import { Meta, StoryObj } from '@storybook/react';

import { SidebarProvider } from '@/components/ui/Sidebar/Sidebar';

import AppSidebar from './AppSidebar';

const meta: Meta<typeof AppSidebar> = {
  title: 'Layout/AppSidebar',
  component: AppSidebar,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof AppSidebar>;

export const Default: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-screen w-[280px] border-r">
        <AppSidebar />
      </div>
    </SidebarProvider>
  ),
};
