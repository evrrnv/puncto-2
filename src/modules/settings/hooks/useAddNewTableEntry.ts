import { nanoid } from 'nanoid';
import { useParams, usePathname, useRouter } from 'next/navigation';

import { getChildRouteWithAddString } from '@/routes/utils/getChildRouteWithAddString';
import { replacePathParams } from '@/routes/utils/replacePathParams';

import { createMergedSlug } from '../utils/createMergedSlug';

export const useAddNewTableEntry = () => {
  const pathname = usePathname();
  const slug = useParams();
  const router = useRouter();

  return ({ key }: { key: string }) => {
    const newId = nanoid();
    const targetRoute = getChildRouteWithAddString({ pathname });

    const mergedSlug = createMergedSlug({
      existingSlug: slug,
      slugToConstructKey: key,
      slugToConstructValue: newId,
    });

    const targetPathWithReplacedParams = replacePathParams({
      path: targetRoute?.path,
      slug: mergedSlug,
    });

    router.push(targetPathWithReplacedParams);
  };
};
