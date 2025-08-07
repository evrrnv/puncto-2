import { AppRoute } from '@/types/routes';

import { findRouteByPath } from './findRouteByPath';

export const getChildRouteWithAddString = ({
  pathname,
}: {
  pathname: string;
}): AppRoute | undefined => {
  const currentRoute = findRouteByPath(pathname);

  if (!currentRoute?.children) return undefined;

  return Object.values(currentRoute.children).find((child) =>
    child.path.endsWith('/add'),
  );
};
