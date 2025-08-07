import { usePathname } from 'next/navigation';

import { findRouteByPath } from '@/routes/utils/findRouteByPath';
import { AppRoute } from '@/types/routes';

import { useChildrenRoutes } from './useChildrenRoutes';
import { useGrandparentSiblingsRoutesWithReplacedParams } from './useGrandparentSiblingsRoutesWithReplacedParams';
import { useParentSiblingsRoutesWithReplacedParams } from './useParentSiblingsRoutesWithReplacedParams';
import { useSiblingsRoutesWithReplacedParams } from './useSiblingsRoutesWithReplacedParams';

export const useSectionSidebar = () => {
  const pathname = usePathname();

  const currentRoute = findRouteByPath(pathname);

  const siblingRoutesWithReplacedParams = useSiblingsRoutesWithReplacedParams();

  const childrenRoutes = useChildrenRoutes();

  const parentSiblingsRoutesWithReplacedParams =
    useParentSiblingsRoutesWithReplacedParams();

  const grandparentSiblingsRoutesWithReplacedParams =
    useGrandparentSiblingsRoutesWithReplacedParams();

  const filterRoutes = (routes: AppRoute[] = []) =>
    routes.filter((route) => route.navigation);

  if (currentRoute?.sectionSidebar !== 'none') {
    if (currentRoute?.sectionSidebar === 'parent') {
      return filterRoutes(parentSiblingsRoutesWithReplacedParams);
    } else if (currentRoute?.sectionSidebar === 'siblings') {
      return filterRoutes(siblingRoutesWithReplacedParams);
    } else if (currentRoute?.sectionSidebar === 'children') {
      return filterRoutes(childrenRoutes);
    } else if (currentRoute?.sectionSidebar === 'grandparent') {
      return filterRoutes(grandparentSiblingsRoutesWithReplacedParams);
    }
  }
};
