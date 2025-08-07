import { FC } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';

import { Text } from '@/components';
import { WorkingTimeModelDayType } from '@/modules/timesheet/types';

type DayEntryProps = {
  row: Row<WorkingTimeModelDayType>;
};

const DayEntryCell: FC<DayEntryProps> = ({ row }) => {
  // const dayDate = dayjs(row.original.dayDate).format('dddd');
  const dayDate =
    row.original.weekday.charAt(0).toUpperCase() +
    row.original.weekday.slice(1).toLowerCase();

  return (
    <div className="flex flex-row items-center min-w-10">
      {/* Date display */}
      <div className="flex flex-col gap-1 min-w-20 font-normal text-gray-700">
        {dayDate}
      </div>
    </div>
  );
};

const DayEntry: ColumnDef<WorkingTimeModelDayType> = {
  id: 'dayTableDayEntry',
  header: () => (
    <div className="flex flex-row gap-x-1">
      <span>Tag</span>
      <span className="text-gray-600 font-light text-xs self-center">und</span>

      <span>Aktivität</span>
    </div>
  ),

  enableSorting: false,
  cell: ({ row }) => <DayEntryCell row={row} />,
  footer: () => (
    <Text variant="subtle" className="pt-2">
      Woche
    </Text>
  ),
  meta: {
    headerTitle: 'Tag & Aktivität',
  },
};

export default DayEntry;
