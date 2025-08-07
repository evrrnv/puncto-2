'use client';

import { Fragment } from 'react';

import {
  Cell,
  Column,
  flexRender,
  HeaderGroup,
  Row,
  Table,
} from '@tanstack/react-table';

import { useWorkingTimeModel } from '@/modules/timesheet/hooks/useWorkingTimeModel';
import { cn } from '@/utils/general/mergeClass';

interface DataTableProps<T> {
  table: Table<T>;
  isLoading?: boolean;
  renderExpandedRow?: (row: Row<T>, rowIndex: number) => React.ReactNode;
  getRowProps?: (
    row: Row<T>,
    rowIndex: number,
  ) => React.HTMLAttributes<HTMLTableRowElement> & { key?: React.Key };
  getCellProps?: (
    cell: Cell<T, unknown>,
    rowIndex: number,
  ) => React.HTMLAttributes<HTMLTableCellElement>;
  getColumnMinWidth?: (column: Column<T>, index: number) => string;
  renderSkeleton?: () => React.ReactNode;
  renderEmpty?: () => React.ReactNode;
  renderFooter?: () => React.ReactNode;
}

export function DataTable<T>({
  table,
  isLoading = false,
  renderExpandedRow,
  getRowProps,
  getCellProps,
  getColumnMinWidth,
  renderSkeleton,
  renderEmpty,
  renderFooter,
}: DataTableProps<T>) {
  const rows = table?.getRowModel().rows;

  const { readOnlyWorkingTimeModelDefinition } = useWorkingTimeModel();

  return (
    <div
      className={cn(
        'overflow-x-auto rounded-md border border-border bg-background',
        !readOnlyWorkingTimeModelDefinition && 'mt-5',
      )}
    >
      <table className="w-full caption-bottom text-sm align-middle">
        <colgroup>
          {table?.getAllColumns().map((column, i) => (
            <col
              key={column.id}
              style={{ minWidth: getColumnMinWidth?.(column, i) || 'auto' }}
            />
          ))}
        </colgroup>
        {/* '<thead className="bg-table-header-bg text-table-header-fg text-sm leading-tight h-12">' */}
        <thead className="text-table-header-fg text-sm leading-tight h-12">
          {table.getHeaderGroups().map((headerGroup: HeaderGroup<T>) => (
            <tr
              key={headerGroup.id}
              className={cn(
                // 'border-b border-border sticky top-0 z-10 shadow-sm bg-table-header-bg',
                'border-b border-border sticky top-0 z-10 shadow-sm ',
                readOnlyWorkingTimeModelDefinition
                  ? 'bg-[hsl(var(--table-header-bg))]/30'
                  : 'bg-table-header-bg',
              )}
            >
              {headerGroup.headers.map((header, index) => (
                <th
                  key={header.id}
                  colSpan={header.colSpan}
                  className={cn(
                    'py-2 px-3 text-left text-sm font-semibold text-table-header-fg',
                    index === headerGroup.headers.length - 1 && 'text-right',
                    header.column.columnDef.meta?.headerClassName,
                  )}
                >
                  {!header.isPlaceholder &&
                    flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody className="[&_tr:last-child]:border-0">
          {isLoading && renderSkeleton
            ? renderSkeleton()
            : rows?.length
              ? rows.map((row, rowIndex) => {
                  const rowProps = getRowProps?.(row, rowIndex);
                  const key = rowProps?.key || row.id;
                  const { key: _ignoredKey, ...restRowProps } = rowProps || {};

                  return (
                    <Fragment key={row.id || _ignoredKey}>
                      <tr
                        key={key}
                        {...restRowProps}
                        className={cn(
                          'border-b border-border hover:bg-muted/50 transition-colors',
                          rowProps?.className,
                        )}
                      >
                        {row.getVisibleCells().map((cell, index, cells) => (
                          <td
                            key={cell.id}
                            {...getCellProps?.(cell, rowIndex)}
                            className={cn(
                              'py-2 px-3 text-sm text-text',
                              index === cells.length - 1 && 'text-right',
                              getCellProps?.(cell, rowIndex)?.className,
                            )}
                          >
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext(),
                            )}
                          </td>
                        ))}
                      </tr>
                      {row.getIsExpanded() &&
                        renderExpandedRow?.(row, rowIndex)}
                    </Fragment>
                  );
                })
              : renderEmpty
                ? renderEmpty()
                : null}
        </tbody>

        {renderFooter && (
          <tfoot
            className={cn(
              '[&_tr]:border-t border-gray-100',
              readOnlyWorkingTimeModelDefinition
                ? 'bg-[hsl(var(--table-header-bg))]/30'
                : '',
            )}
          >
            {renderFooter()}
          </tfoot>
        )}
      </table>
    </div>
  );
}
