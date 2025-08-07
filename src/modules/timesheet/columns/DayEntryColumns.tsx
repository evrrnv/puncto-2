import { ColumnDef } from '@tanstack/react-table';

import {
  DayTableDayEntry,
  RecordedClockTimeRangeTableDayEntry,
  EffectiveRequestedDurationTableDayEntry,
  StatusTableDayEntry,
  ActionTableDayEntry,
} from '@/modules/timesheet/columns/columnDefinition/index';
import { TimeSheetType } from '@/types';

const DayEntryColumns: ColumnDef<TimeSheetType>[] = [
  DayTableDayEntry,
  RecordedClockTimeRangeTableDayEntry,
  EffectiveRequestedDurationTableDayEntry,
  StatusTableDayEntry,
  ActionTableDayEntry,
];

export default DayEntryColumns;
