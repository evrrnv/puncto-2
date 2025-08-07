import { FC, useState } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';
import dayjs, { Dayjs } from 'dayjs';

import { CustomTimeField, PulsingDot, Chip } from '@/components';
import { useTimeTracking } from '@/modules/timetracking/hooks/useTimeTracking';
import { ActivityEntryType, TimeSheetType } from '@/types';
import {
  getMinMaxTimes,
  isNextDay,
  mergeFullDateTimeWithHourAndMinute,
  mergeActivityEntryActivityStartAndEndTimesWithNewTime,
} from '@/utils';
import { isSameDayAsToday } from '@/utils/times/timeProcessing/isSameDayAsToday';

import { useStartStopTimer } from '../../hooks/useStartStopTimer';
import { useTimeSheetTable } from '../../hooks/useTimeSheetTable';

type RecordedClockTimeTableActivityEntryCellProps = {
  activityEntry: Row<ActivityEntryType>;
};

export type TimeType = 'startTime' | 'endTime';

const RecordedClockTimeTableActivityEntryCell: FC<
  RecordedClockTimeTableActivityEntryCellProps
> = ({ activityEntry }) => {
  const {
    original: initialActivityEntryData,
    getParentRow,
    id: activityEntryId,
  } = activityEntry;
  const dayEntry = getParentRow?.() as unknown as Row<TimeSheetType>;
  const { id: dayEntryId, original } = dayEntry;
  const { activityEntry: activityEntryArray } = original;
  const { recordedActivityClockStartTime, recordedActivityClockEndTime } =
    activityEntry.original;
  const { updateActivityEntryData, updateDayEntryData } = useTimeSheetTable();
  const [startTime, setStartTime] = useState<Dayjs | null>(
    recordedActivityClockStartTime
      ? dayjs(recordedActivityClockStartTime)
      : null,
  );
  const [endTime, setEndTime] = useState<Dayjs | null>(
    recordedActivityClockEndTime ? dayjs(recordedActivityClockEndTime) : null,
  );

  const dayDate = original.dayDate;

  const { isRunningTime, setIsRunningTime } = useTimeTracking();

  // Start the timer if the startTime is set and the endTime is not set and the startTime is not in the future or before today
  useStartStopTimer({
    startTime: startTime,
    endTime: endTime,
    activityEntryData: initialActivityEntryData,
  });

  // Check if the end time is next day if both start and end times are set
  const isActivityRecordedEndTimeNextDay =
    recordedActivityClockStartTime && recordedActivityClockEndTime
      ? isNextDay(
          dayjs(recordedActivityClockStartTime),
          dayjs(recordedActivityClockEndTime),
        )
      : false;

  const timeChangeHandler = (
    timeType: TimeType,
    insertedTime: Dayjs | null,
  ) => {
    if (
      !initialActivityEntryData ||
      !dayEntryId ||
      !insertedTime ||
      !activityEntryArray
    )
      return;

    // Validate inserted time
    if (!insertedTime.isValid()) return;

    // Get the current main row date and parse it to dayjs object
    const currentDayEntryDate = dayjs(dayEntry.original.dayDate);

    // Merge the new inserted time with current main row date
    const mergedDateTime = mergeFullDateTimeWithHourAndMinute(
      currentDayEntryDate,
      insertedTime,
    );

    // Update the start and end times based on the timeType
    const newStartTime = timeType === 'startTime' ? mergedDateTime : startTime;
    const newEndTime = timeType === 'endTime' ? mergedDateTime : endTime;

    // Ensure recalculation of `isActivityRecordedEndTimeNextDay` whenever either time changes
    const isActivityRecordedEndTimeNextDay =
      newStartTime && newEndTime && newEndTime.isBefore(newStartTime);

    setStartTime(newStartTime);
    setEndTime(newEndTime);

    // Ensure `mergedDateTime.add(1, 'day')` is correctly assigned
    const updatedEndTime = isActivityRecordedEndTimeNextDay
      ? newEndTime.clone().add(1, 'day')
      : newEndTime;

    // Update the activityEntry with the updated start and end times
    const updatedActivityEntryData: ActivityEntryType = {
      ...initialActivityEntryData,
      recordedActivityClockStartTime: newStartTime?.toISOString() ?? null,
      recordedActivityClockEndTime: updatedEndTime?.toISOString() ?? null,
    };

    // Update the activityEntry with the updated activityEntry data
    updateActivityEntryData({
      dayEntryId,
      activityEntryId,
      newData: updatedActivityEntryData,
    });

    // Merge the start and end times of the activityEntry with the new inserted time and get arrays of updated start and end times
    const { updatedStartTimes, updatedEndTimes } =
      mergeActivityEntryActivityStartAndEndTimesWithNewTime(
        activityEntryArray.map((sr) =>
          sr.id === activityEntryId ? updatedActivityEntryData : sr,
        ),
        (isActivityRecordedEndTimeNextDay && timeType === 'endTime'
          ? updatedEndTime
          : mergedDateTime) as Dayjs,
        timeType,
      );

    // Identify the earliest start time and latest end time from the updated start and end times
    const minStartTime = getMinMaxTimes(updatedStartTimes).minTime || null;
    const maxEndTime = getMinMaxTimes(updatedEndTimes).maxTime || null;

    // Update the main row with the earliest start time and latest end time
    if (minStartTime !== null || maxEndTime !== null) {
      updateDayEntryData({
        dayEntryId: dayEntryId,
        newData: {
          ...original,
          activityEntry: (original?.activityEntry ?? []).map((sr) =>
            sr.id === activityEntryId
              ? {
                  ...sr,
                  recordedActivityClockStartTime:
                    newStartTime?.toISOString() ?? null,
                  recordedActivityClockEndTime:
                    updatedEndTime?.toISOString() ?? null,
                }
              : sr,
          ),
          recordedClockStartTime: minStartTime && minStartTime.toISOString(),
          recordedClockEndTime: maxEndTime && maxEndTime.toISOString(),
        },
      });
    }
  };

  const timeClearHandler = (type: TimeType) => {
    if (type === 'startTime') {
      setStartTime(null);

      updateDayEntryData({
        dayEntryId: dayEntryId,
        newData: {
          ...original,
          recordedClockStartTime: null,
          activityEntry: (original?.activityEntry ?? []).map((sr) =>
            sr.id === activityEntryId
              ? {
                  ...sr,
                  recordedActivityClockStartTime: null,
                }
              : sr,
          ),
        },
      });

      setIsRunningTime(false);
    }
    if (type === 'endTime') {
      setEndTime(null);

      updateDayEntryData({
        dayEntryId: dayEntryId,
        newData: {
          ...original,
          recordedClockEndTime: null,
          activityEntry: (original?.activityEntry ?? []).map((sr) =>
            sr.id === activityEntryId
              ? {
                  ...sr,
                  recordedActivityClockEndTime: null,
                }
              : sr,
          ),
        },
      });

      setIsRunningTime(false);
    }
  };

  return (
    <div className="flex justify-start items-center">
      <div className="">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center justify-center">
          {/* START TIME */}
          <CustomTimeField
            value={startTime}
            onChange={(value) =>
              value
                ? timeChangeHandler('startTime', value)
                : timeClearHandler('startTime')
            }
            autoFocus={!recordedActivityClockStartTime}
          />
          <span className="font-normal text-gray-700 p-2">-</span>

          {/* END TIME */}
          <CustomTimeField
            value={endTime}
            onChange={(value) =>
              value
                ? timeChangeHandler('endTime', value)
                : timeClearHandler('endTime')
            }
          />
        </div>
      </div>
      {isActivityRecordedEndTimeNextDay && (
        <div className="flex items-center pl-2">
          <Chip variant="gray">+1d</Chip>
        </div>
      )}
      <div className="ml-auto">
        {isRunningTime &&
          isSameDayAsToday(dayDate) &&
          startTime &&
          !endTime && <PulsingDot />}
      </div>
    </div>
  );
};

const RecordedClockTimeTableActivityEntry: ColumnDef<ActivityEntryType> = {
  accessorKey: 'recordedClockTimeTableActivityEntry',
  id: 'recordedActivityClockTime',
  cell: ({ row }) => (
    <RecordedClockTimeTableActivityEntryCell activityEntry={row} />
  ),
};

export default RecordedClockTimeTableActivityEntry;
