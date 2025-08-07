'use client';

import React, { FC } from 'react';

import { ParamValue } from 'next/dist/server/request/params';

import SidebarLinks, { SidebarLink } from './SidebarLinks';

// Define the correct shape of a sidebar route
export interface SidebarRoute {
  title: string;
  path: string;
}

export interface SectionSidebarProps {
  links: SidebarRoute[];
  slug: Record<string, ParamValue>;
}

export const SectionSidebar: FC<SectionSidebarProps> = ({ links, slug }) => {
  const sidebarLinks: SidebarLink[] = links.map((link) => ({
    label: link.title,
    href: link.path,
  }));

  return (
    <SidebarLinks
      items={sidebarLinks}
      slug={slug}
      className="bg-sidebar-background min-h-full w-56 shrink-0 border-r border-border"
    />
  );
};
