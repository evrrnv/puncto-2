import { FC } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';

import { Branch } from '@/modules/timesheet/types';


type CategoryItemProps = {
  row: Row<Branch>;
};

const CategoryColumnCell: FC<CategoryItemProps> = ({ row }) => {

  return (
    <div className="flex flex-row items-center">
      {row.original.type}
    </div>
  );
};

 const CategoryColumn: ColumnDef<Branch> = {
  id: 'category',
  header: () => (
    <div className="flex flex-row gap-x-1">
      <span>Kategorie</span>
    </div>
  ),

  enableSorting: false,
  cell: ({ row }) => <CategoryColumnCell row={row} />,
  meta: {
    headerTitle: 'Сategory',
  },
};
export default CategoryColumn;