import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

import { ActivityEntryType } from '@/types';

import { getTotalDurationOfActivityEntryArray } from './getTotalDurationOfActivityEntryArray';

dayjs.extend(duration);

export const getTotalDurationOfActivityEntryArrayFilteredByActivityEntryId = ({
  dataArray = [],
  filteredActivityEntryId,
}: {
  dataArray: ActivityEntryType[] | undefined;
  filteredActivityEntryId?: string;
}) => {
  const entriesToConsider = filteredActivityEntryId
    ? dataArray.filter((entry) => entry.id === filteredActivityEntryId)
    : dataArray;

  return getTotalDurationOfActivityEntryArray(entriesToConsider);
};
