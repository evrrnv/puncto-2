import { ColumnDef, Row } from '@tanstack/react-table';

import { Text } from '@/components';

type GenericTextCellProps<TData> = {
  row: Row<TData>;
  dataKey: keyof TData;
  formatter?: (value: TData[keyof TData]) => string;
};

const GenericTextCell = <TData,>({
  row,
  dataKey,
  formatter,
}: GenericTextCellProps<TData>) => {
  const value = row.original[dataKey];
  const displayValue =
    value != null ? (formatter ? formatter(value) : String(value)) : '-';

  return <Text size="sm">{displayValue}</Text>;
};

const TextColumn = <TData,>(
  dataKey: keyof TData,
  headerTitle: string,
  columnId?: string,
  formatter?: (value: TData[keyof TData]) => string,
): ColumnDef<TData> => ({
  id: columnId ?? String(dataKey),
  header: () => (
    <Text size="sm" weight="semibold" className="text-table-header-fg">
      {headerTitle}
    </Text>
  ),
  enableSorting: false,
  cell: ({ row }) => (
    <GenericTextCell row={row} dataKey={dataKey} formatter={formatter} />
  ),
  meta: {
    headerTitle,
    headerClassName: 'font-semibold text-table-header-fg',
  },
});
export default TextColumn;
