import { useParams, usePathname } from 'next/navigation';

import { getParentRoute } from '@/routes/utils/getParentRoute';
import { getSiblingRoutes } from '@/routes/utils/getSiblingRoutes';
import { replacePathParams } from '@/routes/utils/replacePathParams';

export const useGrandparentSiblingsRoutesWithReplacedParams = () => {
  const pathname = usePathname();
  const slug = useParams();

  // Get the parent route of the current pathname
  const parentRoute = getParentRoute(pathname);

  const grandparentRoute = getParentRoute(parentRoute?.path || '');

  // Get the sibling routes of the parent route
  const grandparentSiblingRoutes = getSiblingRoutes(
    grandparentRoute?.key || '',
  );

  // Replace dynamic path parameters in parents' sibling routes
  const grandparentSiblingRoutesWithReplacedParams =
    grandparentSiblingRoutes.map((route) => {
      const href = replacePathParams({ path: route.path, slug });
      return {
        ...route,
        path: href,
      };
    });
  return grandparentSiblingRoutesWithReplacedParams;
};
