'use client';

import { FC } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import isoWeek from 'dayjs/plugin/isoWeek';

import { ActivityEntryType, TimeSheetType } from '@/types';

import DisplayTime from '../../components/DisplayTime';

dayjs.extend(isoWeek);
dayjs.extend(duration);

const EffectiveRequestedDurationTasksCommentsActivityEntryCell: FC<{
  activityEntry: Row<ActivityEntryType>;
}> = ({ activityEntry }) => {
  const parentRow =
    activityEntry.getParentRow() as unknown as Row<TimeSheetType>;
  if (!parentRow) return null;

  const dayEntryData = parentRow;

  const activityEntryData = activityEntry.original;
  const activityEntriesArray = dayEntryData.original.activityEntry;

  return (
    <div className="flex flex-row gap-x-2 items-center mr-2 whitespace-nowrap">
      <DisplayTime
        type="recordedActivityDuration"
        activityEntryData={activityEntryData}
        activityEntriesArray={activityEntriesArray}
        dayEntryData={dayEntryData}
      />
      <DisplayTime
        type="requiredActivityDuration"
        activityEntryData={activityEntryData}
        activityEntriesArray={activityEntriesArray}
        dayEntryData={dayEntryData}
      />
    </div>
  );
};

const EffectiveRequestedDurationTasksCommentsActivityEntry: ColumnDef<ActivityEntryType> =
  {
    id: 'effectiveRequestedDurationTasksCommentsActivityEntryCell',
    header: undefined,
    cell: ({ row }) => (
      <EffectiveRequestedDurationTasksCommentsActivityEntryCell
        activityEntry={row}
      />
    ),
  };

export default EffectiveRequestedDurationTasksCommentsActivityEntry;
