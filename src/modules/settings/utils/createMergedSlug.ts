import { ParamValue } from 'next/dist/server/request/params';

import { createSlugParam } from '@/routes/utils/createSlugParam';

export const createMergedSlug = ({
  existingSlug,
  slugToConstructKey,
  slugToConstructValue,
}: {
  existingSlug: Record<string, ParamValue>;
  slugToConstructKey: string;
  slugToConstructValue: string;
}) => {
  const constructedSlug = createSlugParam({
    key: slugToConstructKey,
    value: slugToConstructValue,
  });

  const mergedSlug = {
    ...existingSlug,
    ...constructedSlug,
  };

  return mergedSlug;
};
