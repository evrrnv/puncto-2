import { ColumnDef } from '@tanstack/react-table';

import { WorkingTimeModelDayType } from '@/modules/timesheet/types';
import {
  DayEntry,
  DayTypeEntry,
  EffectiveRequestedDurationTableDayEntry,
  ActionDayEntry,
} from '@/modules/workingTimeModel/columns/columnDefinition/index';

export const getDayEntryColumns = (
  showAction: boolean,
): ColumnDef<WorkingTimeModelDayType>[] => [
  DayEntry,
  DayTypeEntry,
  EffectiveRequestedDurationTableDayEntry,
  ...(showAction ? [ActionDayEntry] : []),
];
