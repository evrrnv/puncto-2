import { useParams, usePathname } from 'next/navigation';

import { findRouteByPath } from '@/routes/utils/findRouteByPath';
import { getSiblingRoutes } from '@/routes/utils/getSiblingRoutes';
import { replacePathParams } from '@/routes/utils/replacePathParams';

export const useSiblingsRoutesWithReplacedParams = () => {
  const pathname = usePathname();
  const slug = useParams();

  // Get the current route based on the pathname
  const currentRoute = findRouteByPath(pathname);

  // Get the sibling routes of the current route
  const siblingRoutes = getSiblingRoutes(currentRoute?.key ?? '');

  // Replace dynamic path parameters in sibling routes
  const siblingRoutesWithReplacedParams = siblingRoutes.map((route) => {
    const href = replacePathParams({ path: route.path, slug });
    return {
      ...route,
      path: href,
    };
  });
  return siblingRoutesWithReplacedParams;
};
