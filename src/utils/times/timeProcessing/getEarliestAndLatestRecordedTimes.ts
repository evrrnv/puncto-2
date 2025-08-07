// Not used anymore

import { ActivityEntryType } from '@/types';

import { getMinMaxTimes } from './getMinMaxTimes';
import { getValidTimes } from './getValidTimes';

// Get the min start time and max end time from activityEntry array
export const getEarliestAndLatestRecordedTimes = (
  activityEntry: ActivityEntryType[],
) => {
  const startTimes = getValidTimes(
    activityEntry.map(
      (activityEntry) => activityEntry.recordedActivityClockStartTime,
    ),
  );
  const endTimes = getValidTimes(
    activityEntry.map(
      (activityEntry) => activityEntry.recordedActivityClockEndTime,
    ),
  );

  return {
    minStartTime: getMinMaxTimes(startTimes).minTime,
    maxEndTime: getMinMaxTimes(endTimes).maxTime,
  };
};
