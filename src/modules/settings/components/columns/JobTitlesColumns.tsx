import { ColumnDef, Row } from '@tanstack/react-table';

import { ActionColumn, Button, StatusColumn } from '@/components';
import { GenericTableColumnDefinitionParams } from '@/context/GenericTableProvider';
import { JobTitleDataType } from '@/modules/timesheet/types';

import { useSluggedClickHandler } from '../../hooks/useSluggedClickHandler';

const JobTitleNameCell = ({ row }: { row: Row<JobTitleDataType> }) => {
  const name = row.getValue<string>('label');

  const { handleClick } = useSluggedClickHandler({
    row,
    slugKeyName: 'jobTitleId',
  });

  return (
    <Button variant="link" size="none" onClick={handleClick}>
      {name}
    </Button>
  );
};

export const getJobTitlesColumns = ({
  onDelete,
  onToggleStatus,
}: GenericTableColumnDefinitionParams): ColumnDef<JobTitleDataType>[] => [
  {
    accessorKey: 'label',
    header: 'Bezeichnung',
    cell: ({ row }) => <JobTitleNameCell row={row} />,
  },
  // TextColumn('label', 'Bezeichnung'),
  StatusColumn({
    onToggle: onToggleStatus ?? (() => {}),
    activeKey: 'isActive',
  }),
  ActionColumn({
    tableItemsId: 'jobTitleId',
    onDelete,
    allowDuplication: false,
    showSettings: true,
  }) as ColumnDef<JobTitleDataType>,
];
