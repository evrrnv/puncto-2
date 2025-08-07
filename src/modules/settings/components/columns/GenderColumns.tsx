import { ColumnDef, Row } from '@tanstack/react-table';

import { ActionColumn, Button, StatusColumn } from '@/components';
import { GenericTableColumnDefinitionParams } from '@/context/GenericTableProvider';
import { GenderType } from '@/modules/timesheet/types';

import { useSluggedClickHandler } from '../../hooks/useSluggedClickHandler';

const GenderNameCell = ({ row }: { row: Row<GenderType> }) => {
  const name = row.getValue<string>('label');

  const { handleClick } = useSluggedClickHandler({
    row,
    slugKeyName: 'genderId',
  });

  return (
    <Button variant="link" size="none" onClick={handleClick}>
      {name}
    </Button>
  );
};

export const getGenderColumns = ({
  onDelete,
  onToggleStatus,
}: GenericTableColumnDefinitionParams): ColumnDef<GenderType>[] => [
  {
    accessorKey: 'label',
    header: 'Bezeichnung',
    cell: ({ row }) => <GenderNameCell row={row} />,
  },
  // TextColumn('label', 'Bezeichnung'),
  StatusColumn({
    onToggle: onToggleStatus ?? (() => {}),
    activeKey: 'isActive',
  }),
  ActionColumn({
    tableItemsId: 'genderId',
    onDelete,
    allowDuplication: false,
    showSettings: true,
  }) as ColumnDef<GenderType>,
];
