import { findRouteByPath } from './findRouteByPath';

export const getFirstChildRouteByPath = ({
  pathname,
}: {
  pathname: string;
}) => {
  const currentRoute = findRouteByPath(pathname);

  const nextPath = Object.values(currentRoute?.children ?? {})[0];

  return nextPath;
};
