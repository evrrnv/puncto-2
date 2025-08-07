'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
} from '@/components';
import Footer from '@/components/layout/Footer/Footer';

import SidebarLogo from './SidebarLogo';
import SidebarSectionAccount from './SidebarSectionAccount';
import SidebarSectionAdmin from './SidebarSectionAdmin';
import SidebarSectionPersonal from './SidebarSectionPersonal';

export default function AppSidebar(
  props: React.ComponentProps<typeof Sidebar>,
) {
  return (
    <Sidebar collapsible="none" className="group" {...props}>
      <SidebarContent>
        <SidebarGroup>
          <SidebarLogo />
          <SidebarGroupContent>
            <SidebarSectionPersonal />
            <SidebarSectionAdmin />
            <SidebarSectionAccount />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="group-data-[state=collapsed]:hidden group-data-[state=expanded]:block">
          <Footer />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
