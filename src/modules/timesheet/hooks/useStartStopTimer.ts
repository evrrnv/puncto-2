import { useEffect } from 'react';

import dayjs, { Dayjs } from 'dayjs';

import { useTimeTracking } from '@/modules/timetracking/hooks/useTimeTracking';
import { ActivityEntryType } from '@/types';

export const useStartStopTimer = ({
  startTime,
  endTime,
  activityEntryData,
}: {
  startTime: Dayjs | null;
  endTime: Dayjs | null;
  activityEntryData: ActivityEntryType;
}) => {
  const { isRunningTime, handleStartTimer, handleStopTimer } =
    useTimeTracking();

  useEffect(() => {
    const now = dayjs();

    // Ensure startTime exists and is not in the future or before today
    if (
      !startTime ||
      startTime.isAfter(now) ||
      startTime.isBefore(now.startOf('day'))
    ) {
      return;
    }

    // Start the timer only for today's entries
    if (startTime && !endTime) {
      handleStartTimer({
        insertedStartTime: startTime,
        insertedActivityEntryData: activityEntryData,
      });
    } else if (isRunningTime && startTime && endTime) {
      handleStopTimer(endTime);
    }
  }, [
    startTime,
    endTime,
    isRunningTime /* setIsRunningTime, setElapsedTime */,
    activityEntryData,
    handleStartTimer,
    handleStopTimer,
  ]);
};
