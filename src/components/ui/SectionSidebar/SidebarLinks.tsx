'use client';

import React, { FC } from 'react';

import { ParamValue } from 'next/dist/server/request/params';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useSectionSidebarLabelToHighlight } from '@/modules/settings/hooks/useSectionSidebarLabelToHighlight';
import { cn } from '@/utils/general/mergeClass';

export type SidebarLink = {
  label: string;
  href: string;
  sublinks?: SidebarLink[];
};

interface SidebarLinksProps {
  items: SidebarLink[];
  slug: Record<string, ParamValue>;
  level?: number;
  className?: string;
}

const SidebarLinks: FC<SidebarLinksProps> = ({
  items,
  slug,
  level = 0,
  className,
}) => {
  const sidebarLabelToHighlight = useSectionSidebarLabelToHighlight();
  const currentPath = usePathname();

  return (
    <div
      className={cn(
        level > 0 ? 'ml-4 mt-1 flex flex-col gap-1' : 'flex flex-col gap-1',
        className,
      )}
    >
      {items.map((item) => {
        const isActive = item.label === sidebarLabelToHighlight;
        const isParentOfActive =
          currentPath.startsWith(item.href + '/') && !isActive;

        return (
          <div key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'block py-1 transition-colors rounded-md',
                level === 0 ? 'px-2 text-sm font-medium' : 'pl-3 text-sm',
                isActive && 'text-primary font-semibold decoration-primary',
                isParentOfActive &&
                  'text-muted-foreground hover:text-foreground',
                !isActive &&
                  !isParentOfActive &&
                  'text-muted-foreground hover:text-foreground',
              )}
            >
              {item.label}
            </Link>

            {item.sublinks && (
              <SidebarLinks
                items={item.sublinks}
                slug={slug}
                level={level + 1}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default SidebarLinks;
