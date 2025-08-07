import { ColumnDef, Row } from '@tanstack/react-table';

import { ActionColumn, Button, StatusColumn } from '@/components';
import { GenericTableColumnDefinitionParams } from '@/context/GenericTableProvider';
import { ActivityTypesType } from '@/modules/timesheet/types';

import { useSluggedClickHandler } from '../../hooks/useSluggedClickHandler';

const ActivityTypeNameCell = ({ row }: { row: Row<ActivityTypesType> }) => {
  const { handleClick } = useSluggedClickHandler({
    row,
    slugKeyName: 'activityTypeId',
  });

  const name = row.getValue<string>('label');

  return (
    <Button variant="link" size="none" onClick={handleClick}>
      {name}
    </Button>
  );
};

export const getActivityTypesColumns = ({
  onDelete,
  onToggleStatus,
  onDuplication,
}: GenericTableColumnDefinitionParams): ColumnDef<ActivityTypesType>[] => {
  return [
    {
      accessorKey: 'label',
      header: 'Bezeichnung',
      cell: ({ row }) => <ActivityTypeNameCell row={row} />,
    },
    {
      accessorKey: 'billable',
      header: 'Typ',
      cell: ({ row }) => (row.original.billable ? 'Bezahlt' : 'Unbezahlt'),
    },
    StatusColumn({
      onToggle: onToggleStatus ?? (() => {}),
      activeKey: 'isActive',
    }),
    ActionColumn({
      tableItemsId: 'activityTypeId',
      onDelete,
      onDuplication,
      showSettings: true,
    }) as unknown as ColumnDef<ActivityTypesType>,
  ];
};
