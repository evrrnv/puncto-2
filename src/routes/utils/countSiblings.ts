import { appRoutes } from '@/routes/moduleroutes';
import { AppRoute } from '@/types/routes';

export function countSiblings(pathname: string): number {
  let foundNode: AppRoute | null = null;
  let foundParent: AppRoute | null = null;

  const normalizePath = (path: string) => path.replace(/\[.*?\]/g, '[^/]+');

  const traverse = (node: AppRoute, parent: AppRoute | null = null) => {
    const routePattern = `^${normalizePath(node.path)}$`;
    const regex = new RegExp(routePattern);

    if (regex.test(pathname)) {
      foundNode = node;
      foundParent = parent;
    }

    if (node.children) {
      Object.values(node.children).forEach((child) => traverse(child, node));
    }
  };

  // If appRoutes is declared as AppRoute[] elsewhere, this is valid
  appRoutes.forEach((route) => traverse(route));

  if (!foundNode || !foundParent || !(foundParent as AppRoute).children) {
    return 0;
  }

  return Object.keys((foundParent as AppRoute).children!).length;
}
