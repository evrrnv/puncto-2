// Not used anywhere

import { AppRoute } from '@/types/routes';

export function getChildrenByRoute(
  nodes: AppRoute[],
  targetPath: string,
): { title: string; path: string }[] | null {
  const matches: AppRoute[] = [];

  for (const node of nodes) {
    collectMatchingNodes(node, targetPath, matches);
  }

  if (matches.length === 0) return null;

  // Get the deepest match (highest level number)
  const deepest = matches.reduce((a, b) =>
    (a.level ?? 0) > (b.level ?? 0) ? a : b,
  );

  return extractTitlePathFromChildren(deepest.children);
}

function collectMatchingNodes(
  node: AppRoute,
  targetPath: string,
  matches: AppRoute[],
): void {
  if (node.path === targetPath) {
    matches.push(node);
  }

  if (node.children) {
    for (const key in node.children) {
      collectMatchingNodes(node.children[key], targetPath, matches);
    }
  }
}

function extractTitlePathFromChildren(
  children?: Record<string, AppRoute>,
): { title: string; path: string }[] | null {
  if (!children) return null;

  return Object.values(children).map((child) => ({
    title: child.title,
    path: child.path,
  }));
}
