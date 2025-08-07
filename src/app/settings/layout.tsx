'use client';

import { ReactNode, useMemo, useState } from 'react';

import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';

import {
  Breadcrumbs,
  SectionSidebar,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components';
import { LayoutContext } from '@/hooks/useSettingsContext';
import { cn } from '@/lib/utils';
import { useSectionSidebar } from '@/modules/settings/hooks/useSectionSidebar';
import { useSectionTabs } from '@/modules/settings/hooks/useSectionTabs';
import { useSectionTabsLabelToHighlight } from '@/modules/settings/hooks/useSectionTabsLabelToHighlight';
import { findRouteByPath } from '@/routes/utils/findRouteByPath';
import { replacePathParams } from '@/routes/utils/replacePathParams';

export default function SettingsLayout() {
  const [settingsComponent, setSettingsComponent] = useState<ReactNode>(null);

  const pathname = usePathname();

  const slug = useParams();

  const currentRoute = findRouteByPath(pathname);

  const sectionSidebar = useSectionSidebar();

  const sectionTabs = useSectionTabs();

  const tabsLabelToHighlight = useSectionTabsLabelToHighlight();

  const content = useMemo(() => {
    const activeComponent = settingsComponent ?? currentRoute?.element;

    return (
      <div className="flex h-screen w-full flex-col">
        <Breadcrumbs />
        <div className="flex flex-1 pt-6 gap-6">
          {sectionSidebar && (
            <aside>
              <SectionSidebar links={sectionSidebar} slug={slug} />
            </aside>
          )}

          <main className="flex-1 overflow-x-hidden">
            {sectionTabs ? (
              <Tabs value={pathname} className="flex h-full flex-col">
                <TabsList className="shrink-0 border-b border-border">
                  {sectionTabs?.map((route) => {
                    const tabHref = replacePathParams({
                      path: route.path,
                      slug,
                    });

                    const isActive = tabsLabelToHighlight === route.title;

                    return (
                      <TabsTrigger key={route.key} value={route.path} asChild>
                        <Link
                          href={tabHref}
                          className={cn(
                            'px-3 py-2 text-sm font-medium transition-colors',
                            isActive
                              ? 'text-primary border-b-2 border-primary'
                              : 'text-muted-foreground hover:text-foreground',
                          )}
                        >
                          {route.title}
                        </Link>
                      </TabsTrigger>
                    );
                  })}
                </TabsList>

                <TabsContent value={pathname} className="flex-1 overflow-auto">
                  <section className="py-6">{activeComponent}</section>
                </TabsContent>
              </Tabs>
            ) : (
              <section className="h-full overflow-auto">
                {activeComponent}
              </section>
            )}
          </main>
        </div>
      </div>
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    pathname,
    currentRoute?.element,
    sectionSidebar,
    sectionTabs,
    slug,
    tabsLabelToHighlight,
  ]);

  return (
    <LayoutContext.Provider value={{ settingsComponent, setSettingsComponent }}>
      {content}
    </LayoutContext.Provider>
  );
}
