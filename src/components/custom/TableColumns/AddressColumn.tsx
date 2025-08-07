'use client';

import { FC } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';

import { Button } from '@/components/ui';
import { useSluggedClickHandler } from '@/modules/settings/hooks/useSluggedClickHandler';
import { Branch } from '@/modules/timesheet/types';

type AddressItemProps = {
  row: Row<Branch>;
};

const AddressColumnCell: FC<AddressItemProps> = ({ row }) => {
  const { name } = row.original || {};

  const { handleClick } = useSluggedClickHandler({
    row,
    slugKeyName: 'locationId',
  });

  return (
    <Button variant="link" size="none" onClick={handleClick}>
      {name}
    </Button>
  );
};

const AddressColumn: ColumnDef<Branch> = {
  id: 'address',
  header: () => <div className="flex flex-row gap-x-1">Standortname</div>,
  enableSorting: false,
  cell: ({ row }) => <AddressColumnCell row={row} />,
  meta: {
    headerTitle: 'Location Name',
  },
};

export default AddressColumn;
