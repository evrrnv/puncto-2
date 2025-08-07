import { ColumnDef, Row } from '@tanstack/react-table';

import { Chip, Switch } from '@/components';
import { cn } from '@/utils';

type StatusCellProps<TData extends { id: string }> = {
  row: Row<TData>;
  onToggle: (id: string) => void;
  enabled?: boolean;
  activeKey: keyof TData;
};

const StatusCell = <TData extends { id: string }>({
  row,
  onToggle,
  enabled = true,
  activeKey,
}: StatusCellProps<TData>) => {
  const original = row.original;
  const isActive = Boolean(original[activeKey]);

  return (
    <div className="flex items-center space-x-2 w-[100px]">
      <Switch
        id={`status-${original.id}`}
        checked={isActive}
        onCheckedChange={() => onToggle(original.id)}
        className="cursor-pointer"
        disabled={!enabled}
      />
      <Chip
        variant={isActive ? 'success' : 'error'}
        onClick={enabled ? () => onToggle(original.id) : undefined}
        className={cn(
          enabled ? 'cursor-pointer' : 'cursor-not-allowed opacity-70',
        )}
      >
        {isActive ? 'Aktiv' : 'Archiviert'}
      </Chip>
    </div>
  );
};

const StatusColumn = <TData extends { id: string }>({
  onToggle,
  enabled,
  activeKey,
}: {
  onToggle: (id: string) => void;
  enabled?: boolean;
  activeKey: keyof TData;
}): ColumnDef<TData> => ({
  id: 'status',
  header: () => <div className="flex flex-row gap-x-1">Status</div>,
  enableSorting: false,
  cell: ({ row }) => (
    <StatusCell
      row={row}
      onToggle={onToggle}
      enabled={enabled}
      activeKey={activeKey}
    />
  ),
  meta: {
    headerTitle: 'Status',
  },
});
export default StatusColumn;
