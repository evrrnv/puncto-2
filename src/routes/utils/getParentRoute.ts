import { appRoutes } from '@/routes/moduleroutes';
import { AppRoute } from '@/types/routes';

export function getParentRoute(pathname: string): AppRoute | null {
  let foundParent: AppRoute | null = null;

  const normalizePath = (path: string) => path.replace(/\[.*?\]/g, '[^/]+');

  const traverse = (node: AppRoute, parent: AppRoute | null = null) => {
    const routePattern = `^${normalizePath(node.path)}$`;
    const regex = new RegExp(routePattern);

    if (regex.test(pathname)) {
      foundParent = parent;
    }

    if (node.children) {
      Object.values(node.children).forEach((child) => traverse(child, node));
    }
  };

  appRoutes.forEach((route) => traverse(route));

  return foundParent;
}
