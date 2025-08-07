import { TimeSheetType } from '@/types';

export const assignSameActivityOrder = (
  data: TimeSheetType[],
): TimeSheetType[] => {
  return data.map((entry) => {
    const typeCounters: Record<string, number> = {};

    const updatedActivities = (entry.activityEntry || []).map((activity) => {
      const count = (typeCounters[activity.activityId] || 0) + 1;
      typeCounters[activity.activityId] = count;

      return {
        ...activity,
        sameActivityOrder: count,
      };
    });

    return {
      ...entry,
      activityEntry: updatedActivities,
    };
  });
};
