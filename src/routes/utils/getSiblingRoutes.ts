import { appRoutes } from '@/routes/moduleroutes';
import { AppRoute } from '@/types/routes';

export function getSiblingRoutes(routeKey: string): AppRoute[] {
  let foundNode: AppRoute | null = null;
  let foundParent: AppRoute | null = null;

  const traverse = (node: AppRoute, parent: AppRoute | null = null) => {
    if (node.key === routeKey) {
      foundNode = node;
      foundParent = parent;
      return; // Stop traversal once found
    }

    if (node.children) {
      for (const childKey in node.children) {
        traverse(node.children[childKey], node);
        if (foundNode) return; // Exit early if found
      }
    }
  };

  for (const route of appRoutes) {
    traverse(route);
    if (foundNode) break; // Exit once found
  }

  if (!foundNode || !foundParent || !(foundParent as AppRoute).children) {
    return [];
  }

  return Object.values((foundParent as AppRoute).children!);
}
