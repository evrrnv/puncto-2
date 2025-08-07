'use client';

import { createContext, SetStateAction } from 'react';

import { Dayjs } from 'dayjs';
import { Duration } from 'dayjs/plugin/duration';

import { ActivityEntryType } from '@/types';

interface TimeTrackingContextProps {
  isRunningTime: boolean;
  setIsRunningTime: (value: SetStateAction<boolean>) => void;
  startTime: Dayjs | null;
  setStartTime: (value: Dayjs) => void;
  endTime: Dayjs | null;
  setEndTime: (value: SetStateAction<Dayjs | null>) => void;
  elapsedTime: Duration | null;
  setElapsedTime: (value: SetStateAction<Duration | null>) => void;
  handleStartTimer: (params: {
    insertedStartTime: Dayjs;
    // insertedActivityEntryId: string;
    insertedActivityEntryData: ActivityEntryType;
  }) => void;
  handleStopTimer: (value: Dayjs) => void;
  handleResetTimer: () => void;
  isBillableActivityEntry: boolean | undefined;
  setIsBillableActivityEntry: (
    value: SetStateAction<boolean | undefined>,
  ) => void;
  activityEntryData: ActivityEntryType | null;
  setActivityEntryData: (
    value: SetStateAction<ActivityEntryType | null>,
  ) => void;
}

const TimeTrackingContext = createContext<TimeTrackingContextProps | undefined>(
  undefined,
);

export default TimeTrackingContext;
