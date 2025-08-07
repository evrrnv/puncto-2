import { FC } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';
import { clsx } from 'clsx';
import dayjs from 'dayjs';
import isoWeek from 'dayjs/plugin/isoWeek';

import { Chip } from '@/components';
import { useTimeTracking } from '@/modules/timetracking/hooks/useTimeTracking';
import { TimeSheetType } from '@/types';
import { formatDurationToHoursMinutes } from '@/utils/times/timeFormatting/formatDurationToHoursMinutes ';
import { getTotalDurationOfActivityEntryArrayFilteredByBillableType } from '@/utils/times/timeProcessing/getTotalDurationOfActivityEntryArrayFilteredByBillableType';
import { isSameDayAsToday } from '@/utils/times/timeProcessing/isSameDayAsToday';

import { useWorkingTimeModel } from '../../hooks/useWorkingTimeModel';
import { Weekday } from '../../types';
import { calculateWorkingTimeModelDuration } from '../../utils/calculateWorkingTimeModelDuration';

dayjs.extend(isoWeek);

interface IEffectiveRequestedDurationTableDayEntryProps {
  row: Row<TimeSheetType>;
}

const EffectiveRequestedDurationTableDayEntryCell: FC<
  IEffectiveRequestedDurationTableDayEntryProps
> = ({ row }) => {
  const dayEntryData = row.original;
  const {
    // requestedGrossTimeDuration,
    activityEntry: activityEntryData,
    dayDate,
  } = dayEntryData;

  const {
    isRunningTime,
    elapsedTime,
    activityEntryData: activityEntryDataOfRunningTimeActivity,
    isBillableActivityEntry,
  } = useTimeTracking();

  const { effectiveWorkingTimeModel } = useWorkingTimeModel();

  if (!dayEntryData) {
    return <div>--</div>;
  }

  const weekday = dayjs(dayDate).format('dddd').toLowerCase();


  // Get the requested working time for the day (in minutes as a number) based on the working time model
  const requestedGrossTimeDuration = calculateWorkingTimeModelDuration({
    billableType: 'billable',
    activityTypeId: null,
    weekday: weekday as Weekday,
    workingTimeModel: effectiveWorkingTimeModel,
  });

  // Get the total duration of recorder times of all subrow activities as a Day.js duration object
  const cummulatedRecordedDurationForAllBillableActivitiesPerDay =
    getTotalDurationOfActivityEntryArrayFilteredByBillableType({
      dataArray: activityEntryData,
      billableType: 'billable',
    });

  // Get the total duration of recorder times of all subrow activities as a Day.js duration object
  // const cummulatedRecordedDurationForAllActivitiesPerDay =
  //   getTotalDurationForActivityId({
  //     activityEntriesArray: activityEntryData || [],
  //   });

  // Add running time to the total duration of recorder times of all subrow activities if running time is enabled
  const cummulatedRecordedDurationForAllBillableActivitiesPerDayWithRunningTime =
    isRunningTime &&
    isBillableActivityEntry &&
    activityEntryData?.some(
      (ae) => ae.id === activityEntryDataOfRunningTimeActivity?.id,
    )
      ? cummulatedRecordedDurationForAllBillableActivitiesPerDay.add(
          elapsedTime
            ? dayjs(elapsedTime.asMilliseconds()).diff(dayjs(0), 'milliseconds')
            : dayjs(0).diff(dayjs(0), 'milliseconds'),
        )
      : cummulatedRecordedDurationForAllBillableActivitiesPerDay;

  // Convert requested working time for the day (in minutes as a number) to a Day.js duration object
  const requestedGrossTimeDurationObject =
    requestedGrossTimeDuration !== null
      ? dayjs.duration(requestedGrossTimeDuration, 'minutes')
      : dayjs.duration(0);

  // Calculate the difference between recorded time from subrow activities and requested working time for the day & return a Day.js duration object
  const differenceRecordedRequestedDurationObject = (
    cummulatedRecordedDurationForAllBillableActivitiesPerDayWithRunningTime ||
    dayjs(0).diff(dayjs(0), 'milliseconds')
  ).subtract(
    requestedGrossTimeDurationObject || dayjs(0).diff(dayjs(0), 'milliseconds'),
  );

  // Convert the difference duration object to a formatted string
  const formattedDuration = formatDurationToHoursMinutes(
    differenceRecordedRequestedDurationObject,
  );

  // Check whether formatted duration is negative
  const isNegative =
    formattedDuration && formattedDuration.toString().startsWith('-');

  return (
    <div className="flex flex-row gap-x-2 items-center w-full">
      {/* Display duration of recorded time from subrow activities */}
      <div
        className={clsx(
          'font-normal',
          isRunningTime && isBillableActivityEntry && isSameDayAsToday(dayDate)
            ? 'text-green-600'
            : 'text-gray-700',
        )}
      >
        {formatDurationToHoursMinutes(
          cummulatedRecordedDurationForAllBillableActivitiesPerDayWithRunningTime,
        )}
      </div>

      {requestedGrossTimeDuration !== null &&
        (requestedGrossTimeDuration === 0 ||
          requestedGrossTimeDuration > 0) && (
          <div className="font-normal text-gray-700">/</div>
        )}

      {/* Display duration of requested working time for the day */}
      <div className="font-normal text-gray-700">
        {requestedGrossTimeDuration !== null
          ? formatDurationToHoursMinutes(requestedGrossTimeDurationObject)
          : '--'}
      </div>

      <span className="text-gray-600 font-light text-xs self-center">
        (bezahlt)
      </span>

      {/* Display planned difference as a badge if not zero */}
      <div>
        {differenceRecordedRequestedDurationObject.asMinutes() != 0 ? (
          isNegative ? (
            <Chip variant="error">{formattedDuration}</Chip>
          ) : (
            <Chip variant="success">+{formattedDuration}</Chip>
          )
        ) : null}
      </div>
    </div>
  );
};

const EffectiveRequestedDurationTableDayEntry: ColumnDef<TimeSheetType> = {
  id: 'effectiveRequestedDurationTableDayEntry',
  header: () => (
    <div className="flex flex-row gap-x-2">
      <div className="flex flex-row">Erfasst</div>
      <div>/</div>
      <div className="flex flex-row">Geplant</div>
    </div>
  ),
  enableSorting: false,
  cell: (row) => <EffectiveRequestedDurationTableDayEntryCell row={row.row} />,
  meta: {
    headerTitle: 'Erfasste und geplante effektive Zeit',
    headerClassName: 'min-w-[380px]',
  },
};

export default EffectiveRequestedDurationTableDayEntry;
