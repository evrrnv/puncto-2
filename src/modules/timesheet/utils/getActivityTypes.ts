import { ActivityTypes } from '@/modules/timesheet/TimeSheetData';

export const getActivityTypes = (
  billableType: 'billable' | 'nonBillable' | 'total' | null | undefined,
) => {
  if (billableType === null || billableType === undefined) {
    // If billableType is null or undefined, return an empty array.
    return [];
  }

  return ActivityTypes.flatMap((at) =>
    at.activityTypes.filter((activityType) => {
      if (billableType === 'total') return true;
      return billableType === 'billable'
        ? activityType.billable
        : !activityType.billable;
    }),
  );
};
