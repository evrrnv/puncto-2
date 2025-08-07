import { useParams } from 'next/navigation';

import { BreadcrumbType } from '@/components/custom/Breadcrumbs';

import { findRouteByPath } from './findRouteByPath';
import { getTitlePathByRoute } from './getTitlePathByRoute';
import { replacePathParams } from './replacePathParams';
import { useDynamicParam } from './useDynamicParam';

export const useBreadcrumbs = ({
  currentPath,
}: {
  currentPath: string;
}): BreadcrumbType[] => {
  const slug = useParams();

  // Get necessary dynamic parameter data based on the slug
  const dynamicParamData = useDynamicParam(slug);

  // Get current route based on full pathname
  const currentRoute = findRouteByPath(currentPath);

  // Get initial breadcrumbs based on the current route and filter out those with breadcrumbs false
  const initialCrumbs =
    getTitlePathByRoute(currentRoute?.path)?.filter(
      (crumb) => crumb.breadcrumbs,
    ) || [];

  // Initialise an array to hold final breadcrumbs with dynamic parameters
  const crumbsWithDynamicParam: typeof initialCrumbs = [];

  // Set to track processed dynamic parameters to avoid duplicates
  const processedParams = new Set<string>();

  for (let i = 0; i < initialCrumbs.length; i++) {
    const crumb = initialCrumbs[i];

    const clonedCrumb = { ...crumb };

    // Replace dynamic params in the path if they exist
    clonedCrumb.path = replacePathParams({
      path: crumb.path || '',
      slug: slug,
    });

    // Identify dynamic params in the path
    const paramPathMatch = [...crumb.path.matchAll(/\[([^\]]+)\]/g)].map(
      (m) => m[1],
    );

    // If there is/are dynamic params in the path, we need to process them
    if (paramPathMatch.length > 0) {
      for (const param of paramPathMatch) {
        // If the param has already been processed, skip it
        if (processedParams.has(param)) continue;

        // Find the corresponding dynamic value from the dynamicParamData
        const dynamicValue = dynamicParamData.find(
          (d) => d.key === param,
        )?.name;

        // If a dynamic value exists, push a new breadcrumb with the dynamic value
        crumbsWithDynamicParam.push({
          ...clonedCrumb,
          title: dynamicValue ?? clonedCrumb.title,
        });

        // Add the param to the processed set to avoid duplicates
        processedParams.add(param);
      }
    }

    // Add clonedCrumb to the final breadcrumbs array
    crumbsWithDynamicParam.push(clonedCrumb);
  }

  // Remove duplicates by title and path using a Set for linear time complexity
  const seen = new Set<string>();
  const filteredCrumbs = crumbsWithDynamicParam.filter((crumb) => {
    const identifier = `${crumb.path}-${crumb.title}`;
    if (seen.has(identifier)) {
      return false;
    }
    seen.add(identifier);
    return true;
  });

  return filteredCrumbs;
};
