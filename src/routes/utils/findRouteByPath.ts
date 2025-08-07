import { AppRoute } from '@/types/routes';

import { appRoutes } from '../moduleroutes';

export function findRouteByPath(path: string): AppRoute | undefined {
  for (const route of appRoutes) {
    const found = getDeepestMatchingRoute(path, route);
    if (found) return found;
  }
  return undefined;
}

function getDeepestMatchingRoute(
  path: string,
  route: AppRoute,
): AppRoute | undefined {
  if (route.children) {
    for (const key in route.children) {
      const child = route.children[key];
      const found = getDeepestMatchingRoute(path, child);
      if (found) return found;
    }
  }

  if (pathsMatch(route.path, path)) {
    return route;
  }

  return undefined;
}

function pathsMatch(routePath: string, currentPath: string): boolean {
  const routeParts = routePath.split('/').filter(Boolean);
  const currentParts = currentPath.split('/').filter(Boolean);

  if (routeParts.length !== currentParts.length) return false;

  return routeParts.every((part, i) => {
    const isDynamic = part.startsWith('[') && part.endsWith(']');
    return isDynamic || part === currentParts[i];
  });
}
