'use client';

import { FC } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';

import { Button } from '@/components/ui';
import { useSluggedClickHandler } from '@/modules/settings/hooks/useSluggedClickHandler';
import { UserType } from '@/modules/timesheet/types';

type EmployeeNameColumnProps = {
  row: Row<UserType>;
};

const EmployeeNameColumnCell: FC<EmployeeNameColumnProps> = ({ row }) => {
  const { firstName, lastName } = row.original || {};
  const { handleClick } = useSluggedClickHandler({
    row,
    slugKeyName: 'employeeId',
  });

  const name = `${lastName || ''}, ${firstName || ''}`.trim();

  return (
    <Button variant="link" size="none" onClick={handleClick}>
      {name}
    </Button>
  );
};

const EmployeeNameColumn: ColumnDef<UserType> = {
  id: 'firstName',
  header: () => <div className="flex flex-row gap-x-1">Name</div>,
  enableSorting: false,
  cell: ({ row }) => <EmployeeNameColumnCell row={row} />,
  meta: {
    headerTitle: 'Employee Name',
  },
};

export default EmployeeNameColumn;
