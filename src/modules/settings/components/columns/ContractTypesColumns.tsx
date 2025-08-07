import { ColumnDef, Row } from '@tanstack/react-table';
// import { useParams, usePathname } from 'next/navigation';

import { ActionColumn, Button, StatusColumn } from '@/components';
import { GenericTableColumnDefinitionParams } from '@/context/GenericTableProvider';
import { ContractTypeDataType } from '@/modules/timesheet/types';
// import { createSlugParam } from '@/routes/utils/createSlugParam';

import { useSluggedClickHandler } from '../../hooks/useSluggedClickHandler';

const ContractTypeNameCell = ({ row }: { row: Row<ContractTypeDataType> }) => {
  const name = row.getValue<string>('label');

  const { handleClick } = useSluggedClickHandler({
    row,
    slugKeyName: 'contractTypeId',
  });

  return (
    <Button variant="link" size="none" onClick={handleClick}>
      {name}
    </Button>
  );
};

export const getContractTypesColumns = ({
  onDelete,
  onToggleStatus,
}: GenericTableColumnDefinitionParams): ColumnDef<ContractTypeDataType>[] => [
  {
    accessorKey: 'label',
    header: 'Bezeichnung',
    cell: ({ row }) => <ContractTypeNameCell row={row} />,
  },
  StatusColumn({
    onToggle: onToggleStatus ?? (() => {}),
    activeKey: 'isActive',
  }),
  ActionColumn({
    tableItemsId: 'contractTypeId',
    onDelete,
    allowDuplication: false,
    showSettings: true,
  }) as ColumnDef<ContractTypeDataType>,
];
