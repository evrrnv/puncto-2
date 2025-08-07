import { usePathname } from 'next/navigation';

import { findRouteByPath } from '@/routes/utils/findRouteByPath';

export const useChildrenRoutes = () => {
  const pathname = usePathname();

  // Get the current route based on the pathname
  const currentRoute = findRouteByPath(pathname);

  // Get the children routes of the current route
  const currentRouteChildren = currentRoute?.children;

  // Convert the children routes of the current route to an array
  const currentRouteChildrenRoutesWithReplacedParams = currentRouteChildren
    ? Object.values(currentRouteChildren).map((route) => {
        return route;
      })
    : [];

  return currentRouteChildrenRoutesWithReplacedParams;
};
