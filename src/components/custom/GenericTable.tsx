'use client';

import { Row, Table } from '@tanstack/react-table';

import { Skeleton } from '@/components';
import { DataTable } from '@/components/ui/DataTable/DataTable';
import { cn } from '@/utils/general/mergeClass';

interface GenericTableProps<T extends { id: string }> {
  table: Table<T>;
  rowKey?: (row: Row<T>, index: number) => string;
  className?: string;
  onRowClick?: (row: Row<T>) => void;
  selectedId?: string | null;
  isLoading?: boolean;
}

const GenericTable = <T extends { id: string }>({
  table,
  rowKey,
  className,
  selectedId,
  isLoading = false,
  onRowClick,
}: GenericTableProps<T>) => {
  return (
    <div className={className}>
      <DataTable
        table={table}
        isLoading={isLoading}
        getRowProps={(row, index) => {
          const key = rowKey?.(row, index) ?? `${row.id}-${index}`;
          const isSelected = row.original.id === selectedId;

          return {
            key,
            onClick: () => onRowClick?.(row),
            className: cn(
              'transition-colors border-b border-border',
              isSelected ? 'bg-focus' : 'hover:bg-muted/50',
              onRowClick ? 'cursor-pointer' : 'cursor-default',
            ),
          };
        }}
        getCellProps={(cell) => {
          const index = cell.column.getIndex();
          return {
            className: cn(
              'py-2 px-3 align-middle [&:has([role=checkbox])]:pe-0',
              {
                'py-0': index === 0,
                'pr-0': index === 1,
              },
            ),
          };
        }}
        getColumnMinWidth={(column, i) =>
          i === table.getAllColumns().length - 1 ? '40px' : 'auto'
        }
        renderSkeleton={() => (
          <tr className="border-b border-border">
            {table.getAllColumns().map((_, colIndex) => (
              <td key={`skeleton-${colIndex}`} className="p-5 align-middle">
                <Skeleton className="h-8 w-full rounded-md animate-pulse bg-muted" />
              </td>
            ))}
          </tr>
        )}
        renderEmpty={() => (
          <tr>
            <td
              colSpan={table.getAllColumns().length}
              className="text-center py-4 text-gray-400"
            >
              No data available
            </td>
          </tr>
        )}
      />
    </div>
  );
};

export default GenericTable;
