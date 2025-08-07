import { Dispatch, useEffect, useState } from 'react';

import {
  ColumnDef,
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
} from '@tanstack/react-table';

type UseGenericTableParams<T> = {
  initialData: T[];
  getColumns: () => ColumnDef<T, unknown>[];
  externalSetData?: Dispatch<React.SetStateAction<T[]>>;
  getDefaultSelectedId?: (data: T[]) => string | null;
};

export function useGenericTable<T extends { id: string }>({
  initialData,
  getColumns,
  externalSetData,
}: UseGenericTableParams<T>) {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [internalData, setInternalData] = useState<T[]>(initialData);

  // Update internal data when initialData changes
  useEffect(() => {
    setInternalData(initialData);
  }, [initialData]);

  const data = externalSetData ? initialData : internalData;
  const setData = externalSetData || setInternalData;

  // Update loading state based on data
  useEffect(() => {
    if (data) setIsLoading(false);
    else setIsLoading(true);
  }, [data]);

  const table = useReactTable({
    data,
    columns: getColumns(),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return {
    table,
    data,
    setData,
    isLoading,
    setIsLoading,
  };
}
