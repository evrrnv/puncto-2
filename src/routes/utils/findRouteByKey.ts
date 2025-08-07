// Not used anywhere

import { appRoutes } from '@/routes/moduleroutes';
import { AppRoute } from '@/types/routes';

export function findRouteByKey(key: string): AppRoute | undefined {
  for (const route of appRoutes) {
    const found = getRouteByKey({ key, route });
    if (found) return found;
  }
  return undefined;
}

type GetRouteByKeyArgs = {
  key: string;
  route: AppRoute;
};

function getRouteByKey({
  key,
  route,
}: GetRouteByKeyArgs): AppRoute | undefined {
  if (route.key === key) return route;

  if (route.children) {
    for (const child of Object.values(route.children)) {
      const found = getRouteByKey({ key, route: child });
      if (found) return found;
    }
  }

  return undefined;
}
