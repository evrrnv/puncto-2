import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

import { ActivityEntryType } from '@/types';

dayjs.extend(duration);

export const getTotalDurationOfActivityEntryArray = (
  dataArray: ActivityEntryType[],
) => {
  const totalMinutes = dataArray.reduce((acc, entry) => {
    if (
      !entry.recordedActivityClockStartTime ||
      !entry.recordedActivityClockEndTime
    ) {
      return acc;
    }

    const start = dayjs(entry.recordedActivityClockStartTime);
    const end = dayjs(entry.recordedActivityClockEndTime);

    return start.isValid() && end.isValid()
      ? acc + end.diff(start, 'minutes')
      : acc;
  }, 0);

  return dayjs.duration(totalMinutes, 'minutes');
};
