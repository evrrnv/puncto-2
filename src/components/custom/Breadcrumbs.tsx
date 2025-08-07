'use client';

import { Fragment, useMemo } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components';
import { useBreadcrumbs } from '@/routes/utils/useBreadcrumbs';

export type BreadcrumbType = { title: string; path: string };

function Breadcrumbs() {
  const currentPath = usePathname();
  const crumbsArray = useBreadcrumbs({ currentPath });

  const renderedBreadcrumbs = useMemo(() => {
    if (!currentPath || !crumbsArray?.length) return null;

    if (crumbsArray.length <= 4) {
      return crumbsArray.map((crumb, index) => {
        const isLast = index === crumbsArray.length - 1;
        return (
          <Fragment key={`frag-${crumb.path}-${index}`}>
            <BreadcrumbItem key={`item-${crumb.path}`}>
              {!isLast ? (
                <BreadcrumbLink asChild>
                  <Link href={crumb.path}>{crumb.title}</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{crumb.title}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
            {!isLast && <BreadcrumbSeparator key={`sep-${crumb.path}`} />}
          </Fragment>
        );
      });
    }

    // For 4+ items: first, ellipsis for middle, then last two
    return (
      <>
        {/* First crumb */}
        <Fragment key={`frag-${crumbsArray[0].path}`}>
          <BreadcrumbItem key={`item-${crumbsArray[0].path}`}>
            <BreadcrumbLink asChild>
              <Link href={crumbsArray[0].path}>{crumbsArray[0].title}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator key={`sep-${crumbsArray[0].path}`} />
        </Fragment>

        {/* Middle crumbs in dropdown */}
        <BreadcrumbItem key="ellipsis">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 cursor-pointer">
              <BreadcrumbEllipsis className="size-4" />
              <span className="sr-only">More</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {crumbsArray.slice(1, -2).map((crumb, index) => (
                <DropdownMenuItem
                  asChild
                  className="cursor-pointer"
                  key={`dropdown-${crumb.path}-${index}`}
                >
                  <Link href={crumb.path}>{crumb.title}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator key="sep-ellipsis" />

        {/* Second to last */}
        <Fragment key={`frag-${crumbsArray[crumbsArray.length - 2].path}`}>
          <BreadcrumbItem
            key={`item-${crumbsArray[crumbsArray.length - 2].path}`}
          >
            <BreadcrumbLink asChild>
              <Link href={crumbsArray[crumbsArray.length - 2].path}>
                {crumbsArray[crumbsArray.length - 2].title}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator
            key={`sep-${crumbsArray[crumbsArray.length - 2].path}`}
          />
        </Fragment>

        {/* Last crumb */}
        <BreadcrumbItem
          key={`item-${crumbsArray[crumbsArray.length - 1].path}`}
        >
          <BreadcrumbPage>
            {crumbsArray[crumbsArray.length - 1].title}
          </BreadcrumbPage>
        </BreadcrumbItem>
      </>
    );
  }, [crumbsArray, currentPath]);

  return (
    <Breadcrumb>
      <BreadcrumbList className="flex items-center gap-1">
        {renderedBreadcrumbs}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export default Breadcrumbs;
