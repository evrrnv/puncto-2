import { AppRoute } from '@/types/routes';

import { appRoutes } from '../moduleroutes';

export function getTitlePathByRoute(
  targetPath: string | undefined,
): { title: string; path: string; breadcrumbs: boolean }[] | null {
  for (const node of appRoutes) {
    const result = findTitlePath(node, targetPath);
    if (result) return result;
  }
  return null;
}

function findTitlePath(
  node: AppRoute,
  targetPath: string | undefined,
): { title: string; path: string; breadcrumbs: boolean }[] | null {
  const matchedAtThisLevel =
    node.path === targetPath
      ? [{ title: node.title, path: node.path, breadcrumbs: node.breadcrumbs }]
      : null;

  if (node.children) {
    for (const key in node.children) {
      const child = node.children[key];
      const childPath = findTitlePath(child, targetPath);
      if (childPath) {
        return [
          { title: node.title, path: node.path, breadcrumbs: node.breadcrumbs },
          ...childPath,
        ];
      }
    }
  }

  return matchedAtThisLevel;
}
