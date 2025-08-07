import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

import { ActivityEntryType } from '@/types';

import { getTotalDurationOfActivityEntryArray } from './getTotalDurationOfActivityEntryArray';

dayjs.extend(duration);

export const getTotalDurationOfActivityEntryArrayForPreviousActivityEntriesWithSameActivityTypeId =
  ({
    activityEntriesArray = [],
    activityEntryId,
    isCurrentActivityEntryIncluded = true,
  }: {
    activityEntriesArray: ActivityEntryType[];
    activityEntryId: string;
    isCurrentActivityEntryIncluded?: boolean;
  }) => {
    // ✅ Filter the activity entry with the given ID
    const filteredEntries = activityEntriesArray.filter(
      (entry) => entry.id === activityEntryId,
    );

    if (filteredEntries.length === 0) {
      return dayjs.duration(0, 'minutes'); // No matching entry, return 0 duration
    }

    const activityId = filteredEntries[0]?.activityId;

    if (!activityId) {
      return dayjs.duration(0, 'minutes'); // No valid activityId found
    }

    // ✅ Get all entries related to the same activity
    let filteredEntriesByActivity = activityEntriesArray.filter(
      (entry) => entry.activityId === activityId,
    );

    // ✅ Get the current activity entry and its `sameActivityOrder`
    const currentActivity = filteredEntriesByActivity.find(
      (entry) => entry.id === activityEntryId,
    );

    const currentActivityOrderId = currentActivity?.sameActivityOrder;

    // ✅ Ensure `sameActivityOrder` exists before filtering
    if (
      currentActivityOrderId !== null &&
      currentActivityOrderId !== undefined
    ) {
      if (isCurrentActivityEntryIncluded) {
        // Include the current activity and only activities before it
        filteredEntriesByActivity = filteredEntriesByActivity.filter(
          (entry) =>
            entry.sameActivityOrder !== null &&
            entry.sameActivityOrder <= currentActivityOrderId, // Fixed to include current activity
        );
      } else {
        // Include only activities before the current one (excluding current activity)
        filteredEntriesByActivity = filteredEntriesByActivity.filter(
          (entry) =>
            entry.sameActivityOrder !== null &&
            entry.sameActivityOrder < currentActivityOrderId, // Exclude current activity
        );
      }
    }

    return getTotalDurationOfActivityEntryArray(filteredEntriesByActivity);
  };
