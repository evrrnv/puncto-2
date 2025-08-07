import { Row } from '@tanstack/react-table';
import { usePathname, useParams } from 'next/navigation';

import { useGenericTableContext } from '@/hooks/useGenericTableContext';

import { createMergedSlug } from '../utils/createMergedSlug';

type UseSluggedClickHandlerProps<T> = {
  row: Row<T>;
  slugKeyName?: string;
  stopPropagation?: boolean;
};

export const useSluggedClickHandler = <T extends { id: string }>({
  row,
  slugKeyName,
  stopPropagation = true,
}: UseSluggedClickHandlerProps<T>) => {
  const { handleRowClick } = useGenericTableContext();
  const pathname = usePathname();
  const slug = useParams();

  const id = row.original.id;

  const mergedSlug = createMergedSlug({
    existingSlug: slug,
    slugToConstructKey: slugKeyName ?? '',
    slugToConstructValue: id,
  });

  const handleClick = (e?: React.MouseEvent) => {
    if (stopPropagation) e?.stopPropagation?.();

    handleRowClick({
      row,
      slug: mergedSlug,
      key: slugKeyName,
      pathname,
    });
  };

  return {
    handleClick,
    mergedSlug,
    pathname,
  };
};
