import { ColumnDef, Row } from '@tanstack/react-table';

import { ActionColumn, Button, StatusColumn, TextColumn } from '@/components';
import { GenericTableColumnDefinitionParams } from '@/context/GenericTableProvider';
import { TaskType } from '@/modules/timesheet/types';

import { useSluggedClickHandler } from '../../hooks/useSluggedClickHandler';

const TaskNameCell = ({ row }: { row: Row<TaskType> }) => {
  const name = row.getValue<string>('assignment');

  const { handleClick } = useSluggedClickHandler({
    row,
    slugKeyName: 'taskId',
  });

  return (
    <Button variant="link" size="none" onClick={handleClick}>
      {name}
    </Button>
  );
};

export const getTaskColumns = ({
  onDelete,
  onToggleStatus,
}: GenericTableColumnDefinitionParams): ColumnDef<TaskType>[] => [
  {
    accessorKey: 'assignment',
    header: 'Bezeichnung',
    cell: ({ row }) => <TaskNameCell row={row} />,
  },

  // TextColumn('assignment', 'Bezeichnung'),
  TextColumn('validity', 'Gültigkeit'),
  StatusColumn({
    onToggle: onToggleStatus ?? (() => {}),
    activeKey: 'isActive',
  }),
  ActionColumn({
    tableItemsId: 'taskId',
    onDelete,
    allowDuplication: false,
    showSettings: true,
  }) as ColumnDef<TaskType>,
];
