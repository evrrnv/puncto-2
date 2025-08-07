import { AppRoute } from '@/types/routes';

import { appRoutes } from '../moduleroutes';

import { findRouteByPath } from './findRouteByPath';

export function findTabParentRoute(pathname: string): AppRoute | null {
  const route = findRouteByPath(pathname);
  if (!route) return null;

  // Try current route first
  if (route.sectionTabs === 'children') return route;

  // Try traversing up (recursively)
  const findParent = (r: AppRoute, routes: AppRoute[]): AppRoute | null => {
    for (const route of routes) {
      const children = Object.values(route.children || {});
      if (children.includes(r)) return route;
      for (const child of children) {
        const maybe = findParent(r, [child]);
        if (maybe) return maybe;
      }
    }
    return null;
  };

  const parent = findParent(route, appRoutes);
  if (parent?.sectionTabs === 'children') return parent;

  return null;
}
