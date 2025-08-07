import { ActivityEntryType } from '@/types';

// Get Highest Same ActivityOrder from an array of activities
export const getHighestSameActivityOrder = ({
  activityEntriesArray = [],
  activityId,
}: {
  activityEntriesArray: ActivityEntryType[] | undefined;
  activityId: string;
}): number | null => {
  const filteredEntries = activityEntriesArray
    .filter(
      (activityEntry) =>
        activityEntry.activityId === activityId &&
        activityEntry.sameActivityOrder !== null,
    )
    .map((activityEntry) => activityEntry.sameActivityOrder as number);

  return filteredEntries.length ? Math.max(...filteredEntries) : null;
};
