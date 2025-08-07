import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

import { ActivityEntryType } from '@/types';

import { getTotalDurationOfActivityEntryArray } from './getTotalDurationOfActivityEntryArray';

dayjs.extend(duration);

export const getTotalDurationOfActivityEntryArrayFilteredByActivityTypeId = ({
  activityEntriesArray = [],
  filteredActivityTypeId,
}: {
  activityEntriesArray: ActivityEntryType[];
  filteredActivityTypeId?: string;
}) => {
  const filteredEntries = filteredActivityTypeId
    ? activityEntriesArray.filter(
        (entry) => entry.activityId === filteredActivityTypeId,
      )
    : activityEntriesArray;
  return getTotalDurationOfActivityEntryArray(filteredEntries);
};
