import { ColumnDef } from '@tanstack/react-table';

import { WorkingTimeModelDayActivityEntry } from '@/modules/timesheet/types';
import {
  ActivityEntry,
  RecordedTimeActivityEntry,
  EffectiveRequestedDurationTasksCommentsActivityEntry,
  ActionActivityEntry,
} from '@/modules/workingTimeModel/columns/columnDefinition/index';

export const getActivityEntryColumns = (
  showAction: boolean,
): ColumnDef<WorkingTimeModelDayActivityEntry>[] => [
  ActivityEntry,
  RecordedTimeActivityEntry,
  EffectiveRequestedDurationTasksCommentsActivityEntry,
  ...(showAction ? [ActionActivityEntry] : []),
];
