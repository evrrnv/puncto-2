// Not used anywhere

import { AppRoute } from '@/types/routes';

export function getDirectDescendantRoutesByKey(
  key: string,
  routes: AppRoute[],
): { key: string; title: string }[] {
  function findRouteByKey(routes: AppRoute[]): AppRoute | undefined {
    for (const route of routes) {
      if (route.key === key) return route;
      if (route.children) {
        const children = Object.values(route.children);
        const found = findRouteByKey(children);
        if (found) return found;
      }
    }
    return undefined;
  }

  const targetRoute = findRouteByKey(routes);

  if (!targetRoute?.children) return [];

  return Object.values(targetRoute.children).map(({ key, title }) => ({
    key,
    title,
  }));
}
