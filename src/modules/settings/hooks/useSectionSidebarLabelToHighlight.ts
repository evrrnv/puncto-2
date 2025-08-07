import { usePathname } from 'next/navigation';

import { findRouteByPath } from '@/routes/utils/findRouteByPath';
import { getParentRoute } from '@/routes/utils/getParentRoute';

export const useSectionSidebarLabelToHighlight = () => {
  const pathame = usePathname();

  const currentRoute = findRouteByPath(pathame);

  const parentRoute = getParentRoute(pathame);

  const grandparentRoute = getParentRoute(parentRoute?.path ?? '');

  const currentRouteSidebarConfig = currentRoute?.sectionSidebar;
  if (currentRouteSidebarConfig === 'parent') {
    return parentRoute?.title;
  } else if (currentRouteSidebarConfig === 'siblings') {
    return currentRoute?.title;
  } else if (currentRouteSidebarConfig === 'none') {
    return '';
  } else if (currentRouteSidebarConfig === 'grandparent') {
    return grandparentRoute?.title;
  }
};
