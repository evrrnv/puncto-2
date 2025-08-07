import { ColumnDef } from '@tanstack/react-table';

import { Button } from '@/components';

export function LinkTextColumn<TData extends { id: string }>({
  dataKey,
  headerTitle,
  onClick,
}: {
  dataKey: keyof TData;
  headerTitle: string;
  onClick: (id: string) => void;
}): ColumnDef<TData> {
  return {
    id: String(dataKey),
    header: () => headerTitle,
    accessorKey: String(dataKey),
    cell: ({ row }) => {
      const id = row.original.id;
      const rawValue = row.original[dataKey];
      const displayValue = rawValue != null ? String(rawValue) : '-';

      return (
        <Button variant="link" size="none" onClick={() => onClick(id)}>
          {displayValue}
        </Button>
      );
    },
  };
}
