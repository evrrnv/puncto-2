import { useState } from 'react';

import { Home, Settings } from 'lucide-react';

import { Button } from '../Button/Button';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarInput,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarInset,
} from './Sidebar';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Components/Sidebar',
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj;

const DefaultComponent = () => {
  const [open, setOpen] = useState(true);

  return (
    <SidebarProvider open={open} onOpenChange={setOpen}>
      <SidebarTrigger className="absolute top-4 left-4 z-50" />
      <Sidebar collapsible="offcanvas">
        <SidebarHeader>
          <SidebarInput placeholder="Search..." />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Home />
                <span>Home</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>
                <Settings />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <SidebarGroup>
            <SidebarGroupLabel>Group Title</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <span>Sub Item A</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <Button variant="outline">Logout</Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm text-muted-foreground">
          Main application content goes here.
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export const Default: Story = {
  render: () => <DefaultComponent />,
};
