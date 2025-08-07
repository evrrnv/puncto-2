'use client';

import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';

import { Dayjs } from 'dayjs';
import { Duration } from 'dayjs/plugin/duration';

import {
  ActivityTypes,
  // UserData as InitialUserData,
} from '@/modules/timesheet/TimeSheetData';
import { ActivityEntryType } from '@/types';
import { getRunningTime } from '@/utils/times/timeProcessing/getRunningTime';

import TimeTrackingContext from './TimeTrackingContext';

export type TimeTrackingProviderProps = {
  children: ReactNode;
};

const TimeTrackingProvider = ({ children }: TimeTrackingProviderProps) => {
  const [isRunningTime, setIsRunningTime] = useState(false);
  const [startTime, setStartTime] = useState<Dayjs | null>(null);
  const [endTime, setEndTime] = useState<Dayjs | null>(null);
  const [elapsedTime, setElapsedTime] = useState<Duration | null>(null);
  const [isBillableActivityEntry, setIsBillableActivityEntry] = useState<
    boolean | undefined
  >(false);
  const [activityEntryData, setActivityEntryData] =
    useState<ActivityEntryType | null>(null);

  // const [userData, setUserData] = useState<UserType[]>(InitialUserData);

  const stopTimerRef = useRef<(() => void) | null>(null);

  const existingActivityTypes = useMemo(() => {
    return ActivityTypes[0]?.activityTypes || [];
  }, []);

  // Start the timer
  const handleStartTimer = ({
    insertedStartTime,
    // insertedActivityEntryId,
    insertedActivityEntryData,
  }: {
    insertedStartTime: Dayjs;
    insertedActivityEntryData: ActivityEntryType;
  }) => {
    if (stopTimerRef.current) {
      stopTimerRef.current(); // Stop existing interval before starting a new one
    }

    setIsRunningTime(true);
    setStartTime(insertedStartTime);
    setEndTime(null);
    // setActivityEntryId(insertedActivityEntryId);
    setActivityEntryData(insertedActivityEntryData);

    stopTimerRef.current = getRunningTime(insertedStartTime, setElapsedTime);
  };

  // Stop the timer
  const handleStopTimer = (insertedEndTime: Dayjs) => {
    if (!startTime) return;

    if (stopTimerRef.current) {
      stopTimerRef.current(); // Stop the interval
      stopTimerRef.current = null;
    } else {
    }

    setEndTime(insertedEndTime);
    setIsRunningTime(false);
    setActivityEntryData(null);
  };

  // Reset the timer
  const handleResetTimer = () => {
    // Check if there's an active interval
    if (stopTimerRef.current) {
      stopTimerRef.current(); // Stop the interval
      stopTimerRef.current = null; // Clear the reference
    } else {
    }

    // Reset the state values
    setStartTime(null);
    setEndTime(null);
    setIsRunningTime(false);
    setElapsedTime(null);
    setActivityEntryData(null);
  };

  // Determine the billable type
  useEffect(() => {
    const activityEntryBillableType = existingActivityTypes?.find((entry) => {
      return entry.id === activityEntryData?.activityId;
    })?.billable;

    setIsBillableActivityEntry(activityEntryBillableType ?? false);
  }, [activityEntryData?.activityId, existingActivityTypes]);

  return (
    <TimeTrackingContext.Provider
      value={{
        isRunningTime,
        setIsRunningTime,
        startTime,
        setStartTime,
        endTime,
        setEndTime,
        elapsedTime,
        setElapsedTime,
        activityEntryData,
        setActivityEntryData,
        handleStartTimer,
        handleStopTimer,
        handleResetTimer,
        isBillableActivityEntry,
        setIsBillableActivityEntry,
      }}
    >
      {children}
    </TimeTrackingContext.Provider>
  );
};

export default TimeTrackingProvider;
