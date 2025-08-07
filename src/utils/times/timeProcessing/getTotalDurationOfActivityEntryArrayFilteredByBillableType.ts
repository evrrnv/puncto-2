import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

import { ActivityTypes } from '@/modules/timesheet/TimeSheetData';
import { ActivityEntryType } from '@/types';

import { getTotalDurationOfActivityEntryArray } from './getTotalDurationOfActivityEntryArray';

dayjs.extend(duration);

export const getTotalDurationOfActivityEntryArrayFilteredByBillableType = ({
  dataArray = [],
  billableType,
}: {
  dataArray: ActivityEntryType[] | undefined;
  billableType: 'billable' | 'non-billable';
}) => {
  const existingActivityTypes = ActivityTypes[0]?.activityTypes || [];

  const filteredActivityTypes = existingActivityTypes?.filter((entry) => {
    if (billableType === 'billable') {
      return entry.billable;
    } else if (billableType === 'non-billable') {
      return !entry.billable;
    }
    return false;
  });

  // Filter the dataArray based on the filteredActivityTypes
  const entriesToConsider = dataArray?.filter((entry) => {
    const activityType = filteredActivityTypes?.find(
      (type) => type.id === entry.activityId,
    );
    return activityType !== undefined;
  });

  return getTotalDurationOfActivityEntryArray(entriesToConsider);
};
