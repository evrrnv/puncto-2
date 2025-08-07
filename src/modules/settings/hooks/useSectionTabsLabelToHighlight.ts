import { usePathname } from 'next/navigation';

import { findRouteByPath } from '@/routes/utils/findRouteByPath';
import { getParentRoute } from '@/routes/utils/getParentRoute';

export const useSectionTabsLabelToHighlight = () => {
  const pathame = usePathname();

  const currentRoute = findRouteByPath(pathame);

  const parentRoute = getParentRoute(pathame);

  const currentRouteSidebarConfig = currentRoute?.sectionTabs;
  if (currentRouteSidebarConfig === 'parent') {
    return parentRoute?.title;
  } else if (currentRouteSidebarConfig === 'siblings') {
    return currentRoute?.title;
  } else if (currentRouteSidebarConfig === 'none') {
    return '';
  }
};
