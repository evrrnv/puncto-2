import { ColumnDef } from '@tanstack/react-table';

import {
  ActivityTableActivityEntry,
  RecordedClockTimeTableActivityEntry,
  EffectiveRequestedDurationTasksCommentsActivityEntry,
  ActionTableActivityEntry,
} from '@/modules/timesheet/columns/columnDefinition/';
import { ActivityEntryType } from '@/types';

const ActivityEntryColumns: ColumnDef<ActivityEntryType>[] = [
  ActivityTableActivityEntry,
  RecordedClockTimeTableActivityEntry,
  EffectiveRequestedDurationTasksCommentsActivityEntry,
  ActionTableActivityEntry,
];

export default ActivityEntryColumns;
