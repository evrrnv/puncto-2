import { useParams, usePathname } from 'next/navigation';

import { getParentRoute } from '@/routes/utils/getParentRoute';
import { getSiblingRoutes } from '@/routes/utils/getSiblingRoutes';
import { replacePathParams } from '@/routes/utils/replacePathParams';

export const useParentSiblingsRoutesWithReplacedParams = () => {
  const pathname = usePathname();
  const slug = useParams();

  // Get the parent route of the current pathname
  const parentRoute = getParentRoute(pathname);

  // Get the sibling routes of the parent route
  const parentSiblingRoutes = getSiblingRoutes(parentRoute?.key || '');

  // Replace dynamic path parameters in parents' sibling routes
  const parentSiblingRoutesWithReplacedParams = parentSiblingRoutes.map(
    (route) => {
      const href = replacePathParams({ path: route.path, slug });
      return {
        ...route,
        path: href,
      };
    },
  );
  return parentSiblingRoutesWithReplacedParams;
};
