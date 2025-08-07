import { ColumnDef, Row } from '@tanstack/react-table';
import dayjs from 'dayjs';
// import { useParams, usePathname } from 'next/navigation';

import { ActionColumn, Button, StatusColumn, TextColumn } from '@/components';
import { GenericTableColumnDefinitionParams } from '@/context/GenericTableProvider';
// import { useGenericTableContext } from '@/hooks/useGenericTableContext';
import { WorkingContractConditionsDataType } from '@/modules/timesheet/types';
// import { createSlugParam } from '@/routes/utils/createSlugParam';

import { useSluggedClickHandler } from '../../hooks/useSluggedClickHandler';

const ContractNameCell = ({
  row,
}: {
  row: Row<WorkingContractConditionsDataType>;
}) => {
  const name = row.getValue<string>('name');

  const { handleClick } = useSluggedClickHandler({
    row,
    slugKeyName: 'contractId',
  });

  return (
    <Button variant="link" size="none" onClick={handleClick}>
      {name}
    </Button>
  );
};

export const getContractOverviewColumns = ({
  onDelete,
  onToggleStatus,
  onDuplication,
}: GenericTableColumnDefinitionParams): ColumnDef<WorkingContractConditionsDataType>[] => [
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => <ContractNameCell row={row} />,
  },
  TextColumn('startDate', 'Gültig ab', 'startDate', (value) =>
    value ? dayjs(String(value)).format('D MMM YYYY') : '-',
  ),
  StatusColumn({
    onToggle: onToggleStatus ?? (() => {}),
    activeKey: 'isActive',
  }),
  ActionColumn({
    tableItemsId: 'contractId',
    showSettings: true,
    allowDuplication: true,
    onDuplication,
    onDelete,
  }) as ColumnDef<WorkingContractConditionsDataType>,
];
