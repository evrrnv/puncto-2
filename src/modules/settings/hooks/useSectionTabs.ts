import { usePathname } from 'next/navigation';

import { findRouteByPath } from '@/routes/utils/findRouteByPath';
import { AppRoute } from '@/types/routes';

import { useChildrenRoutes } from './useChildrenRoutes';
import { useParentSiblingsRoutesWithReplacedParams } from './useParentSiblingsRoutesWithReplacedParams';
import { useSiblingsRoutesWithReplacedParams } from './useSiblingsRoutesWithReplacedParams';

export const useSectionTabs = () => {
  const pathname = usePathname();

  const currentRoute = findRouteByPath(pathname);

  const siblingRoutesWithReplacedParams = useSiblingsRoutesWithReplacedParams();

  const childrenRoutes = useChildrenRoutes();

  const parentSiblingsRoutesWithReplacedParams =
    useParentSiblingsRoutesWithReplacedParams();

  const filterRoutes = (routes: AppRoute[] = []) =>
    routes.filter((route) => route.navigation);

  if (currentRoute?.sectionTabs !== 'none') {
    if (currentRoute?.sectionTabs === 'siblings') {
      return filterRoutes(siblingRoutesWithReplacedParams);
    } else if (currentRoute?.sectionTabs === 'children') {
      return filterRoutes(childrenRoutes);
    } else if (currentRoute?.sectionTabs === 'parent') {
      return filterRoutes(parentSiblingsRoutesWithReplacedParams);
    }
  }
};
