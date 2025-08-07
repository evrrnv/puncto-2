import { FC } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';
import dayjs from 'dayjs';

import { Chip, PulsingDot } from '@/components';
import { useTimeTracking } from '@/modules/timetracking/hooks/useTimeTracking';
import { TimeSheetType } from '@/types';
import { isNextDay } from '@/utils';
import { isSameDayAsToday } from '@/utils/times/timeProcessing/isSameDayAsToday';

type IRecordedClockTimeRangeTableDayEntryProps = {
  row: Row<TimeSheetType>;
};

const RecordedClockTimeRangeTableDayEntryCell: FC<
  IRecordedClockTimeRangeTableDayEntryProps
> = ({ row }) => {
  const dayEntryData = row.original;

  const { recordedClockStartTime, recordedClockEndTime, dayDate } =
    dayEntryData;

  const isEndTimeNextDay =
    recordedClockStartTime && recordedClockEndTime
      ? isNextDay(recordedClockStartTime, recordedClockEndTime)
      : false;

  const { isRunningTime } = useTimeTracking();

  return (
    <div className="flex justify-start items-center">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center justify-items-center text-center leading-none font-normal text-gray-700">
        <div className="w-[65px] text-center">
          {recordedClockStartTime
            ? dayjs(recordedClockStartTime).format('H:mm')
            : '-- : --'}
        </div>
        <span className="font-normal text-gray-700 p-2">-</span>
        {isRunningTime && isSameDayAsToday(dayDate) ? (
          <span className="text-green-600">Jetzt</span>
        ) : (
          <div className="w-[65px] text-center">
            {recordedClockEndTime
              ? dayjs(recordedClockEndTime).format('H:mm')
              : '-- : --'}
          </div>
        )}
      </div>
      {isEndTimeNextDay && (
        <div className="flex items-center pl-2">
          <Chip variant="gray">+1d</Chip>
        </div>
      )}
      <div className="ml-auto">
        {isRunningTime && !row.getIsExpanded() && isSameDayAsToday(dayDate) && (
          <PulsingDot />
        )}
      </div>
    </div>
  );
};

const RecordedClockTimeRangeTableDayEntry: ColumnDef<TimeSheetType> = {
  accessorFn: (row) => ({
    startTime: row.recordedClockStartTime,
    endTime: row.recordedClockEndTime,
  }),
  id: 'recordedClockTimeRangeTableDayEntry',

  header: () => (
    <div className="flex justify-start">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center justify-items-center text-center pr-6">
        <div className="w-[65px] text-center">Start</div>
        <span className="font-normal text-gray-700 p-2">-</span>
        <div className="w-[65px] text-center">End</div>
      </div>
    </div>
  ),
  enableSorting: false,
  cell: ({ row }) => <RecordedClockTimeRangeTableDayEntryCell row={row} />,
  meta: {
    headerTitle: 'Beginn und Ende der Zeiterfassung',
    /*     headerClassName: "min-w-[230px]", */
  },
};

export default RecordedClockTimeRangeTableDayEntry;
