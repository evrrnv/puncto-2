import { AppRoute } from '@/types/routes';

type GetSectionByPathArgs = {
  path: string;
  routes: AppRoute[];
};

// Match paths like /employees/[employeeId]/login-data
function pathsMatch(routePath: string, currentPath: string): boolean {
  const routeParts = routePath.split('/').filter(Boolean);
  const currentParts = currentPath.split('/').filter(Boolean);

  if (routeParts.length !== currentParts.length) return false;

  return routeParts.every((part, i) => {
    const isDynamic = part.startsWith('[') && part.endsWith(']');
    return isDynamic || part === currentParts[i];
  });
}

function findNearestSectionValueByPathRecursive(
  path: string,
  routes: AppRoute[],
  lastSection?: string,
): string | undefined {
  for (const route of routes) {
    const currentSection = route.section ?? lastSection;

    if (route.path && pathsMatch(route.path, path)) {
      return currentSection;
    }

    if (route.children) {
      const children = Object.values(route.children);
      const match = findNearestSectionValueByPathRecursive(
        path,
        children,
        currentSection,
      );
      if (match) return match;
    }
  }

  return undefined;
}

export function getSectionByPath({
  path,
  routes,
}: GetSectionByPathArgs): string | undefined {
  return findNearestSectionValueByPathRecursive(path, routes);
}
