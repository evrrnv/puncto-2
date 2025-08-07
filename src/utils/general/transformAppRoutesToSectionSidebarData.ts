import { AppRoute } from '@/types/routes';

type SectionSidebarData = {
  label: string;
  href: string;
  sublinks?: SectionSidebarData[];
};

export function transformAppRoutesToSectionSidebarData(
  data: AppRoute[],
): SectionSidebarData[] {
  return data
    .filter((item) => item.navigation !== false) // Filter out hidden routes
    .map((item) => ({
      label: item.title,
      href: item.path,
      sublinks: item.children
        ? transformAppRoutesToSectionSidebarData(Object.values(item.children))
        : undefined,
    }));
}
