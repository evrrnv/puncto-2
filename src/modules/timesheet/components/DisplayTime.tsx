import { FC } from 'react';

import { Row } from '@tanstack/react-table';
import dayjs from 'dayjs';

import { useTimeTracking } from '@/modules/timetracking/hooks/useTimeTracking';
import { ActivityEntryType, TimeSheetType } from '@/types';
import {
  getTotalDurationOfActivityEntryArrayForPreviousActivityEntriesWithSameActivityTypeId,
  getTotalDurationOfActivityEntryArrayFilteredByActivityEntryId,
} from '@/utils';
import { isSameDayAsToday } from '@/utils/times/timeProcessing/isSameDayAsToday';

import { useWorkingTimeModel } from '../hooks/useWorkingTimeModel';
import { calculateWorkingTimeModelDuration } from '../utils/calculateWorkingTimeModelDuration';
import { getHighestSameActivityOrder } from '../utils/getHighestSameActivityOrder';

import FormattedTime from './FormattedTime';

const Slash = () => <div className="font-normal text-gray-700">/</div>;

type DisplayTimeProps = {
  type: 'requiredActivityDuration' | 'recordedActivityDuration';
  activityEntryData: ActivityEntryType;
  activityEntriesArray: ActivityEntryType[] | undefined;
  dayEntryData: Row<TimeSheetType> | undefined;
};

const DisplayTime: FC<DisplayTimeProps> = ({
  type,
  activityEntryData,
  activityEntriesArray,
  dayEntryData,
}) => {
  const dayDate = dayEntryData?.original.dayDate;

  const {
    id: activityEntryId,
    recordedActivityClockStartTime: startTime,
    recordedActivityClockEndTime: endTime,
    activityId,
    sameActivityOrder: activityOrderNumber,
  } = activityEntryData;

  const { isRunningTime, elapsedTime } = useTimeTracking();

  const { effectiveWorkingTimeModel } = useWorkingTimeModel();

  // Get the day of the week for the dayDate as number
  const identifyDayInWorkingTimeModel =
    effectiveWorkingTimeModel?.workingTimeModelDays?.find(
      (day) =>
        day.weekday === dayjs(dayDate).format('dddd').toLocaleLowerCase(),
    )?.weekday;

  // Get the requested activity duration
  const initialRequiredActivityDuration = calculateWorkingTimeModelDuration({
    billableType: 'total',
    activityTypeId: activityId,
    weekday: identifyDayInWorkingTimeModel,
    workingTimeModel: effectiveWorkingTimeModel,
  });

  // Calculate the total duration of individual activity entry
  const individualRecordedActivityDurationObject =
    getTotalDurationOfActivityEntryArrayFilteredByActivityEntryId({
      dataArray: activityEntriesArray,
      filteredActivityEntryId: activityEntryId,
    });

  // Calculate the duration of all previous activities WITH the same activityId
  const allPreviousSameActivitiesWithCurrentActivityDurationObject =
    getTotalDurationOfActivityEntryArrayForPreviousActivityEntriesWithSameActivityTypeId(
      {
        activityEntriesArray: activityEntriesArray || [],
        activityEntryId,
        isCurrentActivityEntryIncluded: true,
      },
    );

  const allPreviousSameActivitiesWithCurrentActivity =
    allPreviousSameActivitiesWithCurrentActivityDurationObject.asMinutes();

  // Calculate the duration of all previous activities WITHOUT the same activityId
  const allPreviousSameActivitiesWithoutCurrentActivityDurationObject =
    getTotalDurationOfActivityEntryArrayForPreviousActivityEntriesWithSameActivityTypeId(
      {
        activityEntriesArray: activityEntriesArray || [],
        activityEntryId,
        isCurrentActivityEntryIncluded: false,
      },
    );

  const allPreviousSameActivitiesWithoutCurrentActivity =
    allPreviousSameActivitiesWithoutCurrentActivityDurationObject.asMinutes();

  // Identify the activtyEntry where the required duration for activty ends
  const intervalWithEndingRequiredDuration =
    initialRequiredActivityDuration >
      allPreviousSameActivitiesWithoutCurrentActivity &&
    initialRequiredActivityDuration <
      allPreviousSameActivitiesWithCurrentActivity;

  // Subtract the total duration of all previous activities with the same activityId (excluding the current activity) from the initially required daily activity duration
  const initialRequiredActivityDurationMinusallPreviousSameActivitiesWithoutCurrentActivity =
    initialRequiredActivityDuration -
    allPreviousSameActivitiesWithoutCurrentActivity;

  // Convert to duration object
  const initialRequiredActivityDurationMinusallPreviousSameActivitiesWithoutCurrentActivityDurationObject =
    dayjs.duration(
      initialRequiredActivityDurationMinusallPreviousSameActivitiesWithoutCurrentActivity,
      'minutes',
    );

  // Get the highest activity order number from array of activities as number
  const highestOrderNumber = getHighestSameActivityOrder({
    activityEntriesArray,
    activityId,
  });

  // Boolean whether the duration of one particular activity is complete (start time and end time exists)
  const isTimeEntryComplete = !!(startTime && endTime);

  // Boolean whether the current activity entry is the only one or the last/newest one
  const isTheOnlyOrLastActivityId = activityOrderNumber === highestOrderNumber;

  // Get formatted recorded activity duration
  const getFormattedRecordedActivityDuration = () => {
    if (isTimeEntryComplete) {
      return (
        <FormattedTime
          durationObjectToFormat={individualRecordedActivityDurationObject}
          color="gray"
        />
      );
    }

    const isSameDay = dayDate && isSameDayAsToday(dayDate);

    if (isRunningTime && startTime && isSameDay) {
      return (
        <FormattedTime
          durationObjectToFormat={elapsedTime || dayjs.duration(0)}
          color="green"
        />
      );
    }

    return (
      <FormattedTime durationObjectToFormat={dayjs.duration(0)} color="gray" />
    );
  };

  // Get formatted required activity duration
  const getFormattedRequiredActivityDuration = () => {
    if (intervalWithEndingRequiredDuration) {
      return (
        <div className="flex flex-row whitespace-nowrap gap-2">
          <Slash />
          <FormattedTime
            durationObjectToFormat={
              isTimeEntryComplete
                ? initialRequiredActivityDurationMinusallPreviousSameActivitiesWithoutCurrentActivityDurationObject
                : individualRecordedActivityDurationObject
            }
            color="gray"
          />
        </div>
      );
    }

    if (
      initialRequiredActivityDurationMinusallPreviousSameActivitiesWithoutCurrentActivity >
      0
    ) {
      return (
        <div className="flex flex-row whitespace-nowrap gap-2">
          <Slash />
          <FormattedTime
            durationObjectToFormat={
              isTheOnlyOrLastActivityId
                ? initialRequiredActivityDurationMinusallPreviousSameActivitiesWithoutCurrentActivityDurationObject
                : individualRecordedActivityDurationObject
            }
            color="gray"
          />
        </div>
      );
    }

    return null;
  };

  if (type === 'recordedActivityDuration') {
    return getFormattedRecordedActivityDuration();
  } else if (type === 'requiredActivityDuration') {
    return getFormattedRequiredActivityDuration();
  }

  return (
    <FormattedTime durationObjectToFormat={dayjs.duration(0)} color="gray" />
  );
};

export default DisplayTime;
