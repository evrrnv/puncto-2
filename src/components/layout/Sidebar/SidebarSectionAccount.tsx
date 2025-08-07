'use client';

import { UserCog, KeyRound } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components';

export default function SidebarSectionAccount() {
  const pathname = usePathname() ?? '';

  return (
    <div className="mb-8">
      <SidebarGroupLabel>EIGENES KONTO</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.includes('/settings/account')}
          >
            <Link href="/settings/account">
              <KeyRound className="h-4 w-4" />
              <span>Zugangsdaten</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.includes('/settings/personal')}
          >
            <Link href="/settings/personal/general">
              <UserCog className="h-4 w-4" />
              <span>Persönliche Daten</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </div>
  );
}
