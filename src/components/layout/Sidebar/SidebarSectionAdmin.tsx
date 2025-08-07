'use client';

import { Users2, Building2 } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components';

export default function SidebarSectionAdmin() {
  const pathname = usePathname() ?? '';

  return (
    <div className="mb-8">
      <SidebarGroupLabel>ADMIN</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.includes('/settings/employees')}
          >
            <Link href="/settings/employees">
              <Users2 />
              <span>Mitarbeiter</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.includes('/settings/organisation')}
          >
            <Link href="/settings/organisation/general">
              <Building2 />
              <span>Organisation</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </div>
  );
}
