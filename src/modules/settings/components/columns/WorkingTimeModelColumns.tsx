import { ColumnDef, Row } from '@tanstack/react-table';

import { ActionColumn, Button, StatusColumn } from '@/components';
import NumberAssignedEmployeesColumn from '@/components/custom/TableColumns/NumberAssignedEmployeesColumn';
import { GenericTableColumnDefinitionParams } from '@/context/GenericTableProvider';
import { WorkingTimeModelType } from '@/modules/timesheet/types';

import { useSluggedClickHandler } from '../../hooks/useSluggedClickHandler';

const WorkingTimeModelNameCell = ({
  row,
}: {
  row: Row<WorkingTimeModelType>;
}) => {
  const name = row.getValue<string>('workingTimeModelName');

  const { handleClick } = useSluggedClickHandler({
    row,
    slugKeyName: 'workingTimeModelId',
  });

  return (
    <Button variant="link" size="none" onClick={handleClick}>
      {name}
    </Button>
  );
};

export const getWorkingTimeModelColumns = ({
  onDelete,
  onToggleStatus,
}: GenericTableColumnDefinitionParams): ColumnDef<WorkingTimeModelType>[] => [
  {
    accessorKey: 'workingTimeModelName',
    header: 'Bezeichnung',
    cell: ({ row }) => <WorkingTimeModelNameCell row={row} />,
  },
  NumberAssignedEmployeesColumn,
  StatusColumn({
    onToggle: onToggleStatus ?? (() => {}),
    activeKey: 'workingTimeModelIsActive',
  }),
  ActionColumn({
    tableItemsId: 'workingTimeModelId',
    onDelete,
    allowDuplication: true,
    showSettings: true,
  }) as ColumnDef<WorkingTimeModelType>,
];
