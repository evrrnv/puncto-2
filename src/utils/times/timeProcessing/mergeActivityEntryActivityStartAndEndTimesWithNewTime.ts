// To be clarified if still needed

import dayjs from 'dayjs';

import { TimeType } from '@/modules/timesheet/columns/columnDefinition/RecordedClockTimeTableActivityEntry';
import { ActivityEntryType } from '@/types';

import { getValidTimes } from './getValidTimes';

// Merge start and end times of sub-rows with a new input time
export const mergeActivityEntryActivityStartAndEndTimesWithNewTime = (
  allActivityEntryData: ActivityEntryType[],
  newTimeInput: dayjs.Dayjs,
  timeType: TimeType,
) => {
  const existingStartTimes = getValidTimes(
    allActivityEntryData.map(
      (activityEntry) => activityEntry.recordedActivityClockStartTime,
    ),
  );
  const existingEndTimes = getValidTimes(
    allActivityEntryData.map(
      (activityEntry) => activityEntry.recordedActivityClockEndTime,
    ),
  );

  let updatedStartTimes = existingStartTimes;
  let updatedEndTimes = existingEndTimes;

  if (timeType === 'startTime') {
    updatedStartTimes = existingStartTimes.some((time) =>
      time.isSame(newTimeInput),
    )
      ? existingStartTimes
      : [...existingStartTimes, newTimeInput];
  } else {
    updatedEndTimes = existingEndTimes.some((time) => time.isSame(newTimeInput))
      ? existingEndTimes
      : [...existingEndTimes, newTimeInput];
  }

  return {
    updatedStartTimes,
    updatedEndTimes,
  };
};
