import { ColumnDef, Row } from '@tanstack/react-table';
// import { useParams, usePathname } from 'next/navigation';

import { ActionColumn, Button, StatusColumn } from '@/components';
import { GenericTableColumnDefinitionParams } from '@/context/GenericTableProvider';
// import { useGenericTableContext } from '@/hooks/useGenericTableContext';
import { DayTypeOptionsType } from '@/modules/timesheet/types';
// import { createSlugParam } from '@/routes/utils/createSlugParam';

import { useSluggedClickHandler } from '../../hooks/useSluggedClickHandler';

const DayTypeNameCell = ({ row }: { row: Row<DayTypeOptionsType> }) => {
  const name = row.getValue<string>('label');

  const { handleClick } = useSluggedClickHandler({
    row,
    slugKeyName: 'dayTypeId',
  });

  return (
    <Button variant="link" size="none" onClick={handleClick}>
      {name}
    </Button>
  );
};

export const getDayTypeColumns = ({
  onDelete,
  onToggleStatus,
}: GenericTableColumnDefinitionParams): ColumnDef<DayTypeOptionsType>[] => [
  {
    accessorKey: 'label',
    header: 'Bezeichnung',
    cell: ({ row }) => <DayTypeNameCell row={row} />,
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
    tableItemsId: 'dayTypeId',
    onDelete,
    allowDuplication: false,
    showSettings: true,
  }) as ColumnDef<DayTypeOptionsType>,
];
