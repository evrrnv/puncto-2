'use client';

import { LayoutList, Files } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components';

type SidebarItem = {
  title: string;
  url: string;
  icon: React.ComponentType;
};

const items: SidebarItem[] = [
  {
    title: 'Stundenzettel',
    url: '/timesheet',
    icon: LayoutList,
  },
  {
    title: 'Verträge',
    url: '/settings/contracts',
    icon: Files,
  },
];

export default function SidebarSectionPersonal() {
  const pathname = usePathname() ?? '';

  return (
    <div className="mb-8">
      <SidebarGroupLabel>PERSÖNLICH</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton asChild isActive={pathname.includes(item.url)}>
              <Link href={item.url}>
                <item.icon />
                <span>{item.title}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </div>
  );
}
