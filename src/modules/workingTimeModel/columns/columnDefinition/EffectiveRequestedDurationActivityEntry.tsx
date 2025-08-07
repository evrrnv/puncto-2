import { FC } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import isoWeek from 'dayjs/plugin/isoWeek';

import FormattedTime from '@/modules/timesheet/components/FormattedTime';
import { useWorkingTimeModel } from '@/modules/timesheet/hooks/useWorkingTimeModel';
import {
  Weekday,
  WorkingTimeModelDayActivityEntry,
} from '@/modules/timesheet/types';
import { calculateWorkingTimeModelDuration } from '@/modules/timesheet/utils/calculateWorkingTimeModelDuration';

dayjs.extend(isoWeek);
dayjs.extend(duration);

const EffectiveRequestedDurationActivityEntryCell: FC<{
  activityEntry: Row<WorkingTimeModelDayActivityEntry>;
}> = ({ activityEntry }) => {
  const { workingTimeModelDefinition } = useWorkingTimeModel();

  const parentRow = activityEntry.getParentRow?.();

  const requestedGrossTimeDuration = calculateWorkingTimeModelDuration({
    billableType: 'total',
    activityTypeId: activityEntry.original.activityTypeId,
    weekday: parentRow?.id as Weekday,
    workingTimeModel: workingTimeModelDefinition,
    activityEntryId: activityEntry.original.id,
  });

  const requestedGrossTimeDurationObject =
    requestedGrossTimeDuration !== null
      ? dayjs.duration(requestedGrossTimeDuration, 'minutes')
      : dayjs.duration(0);

  return (
    <div className="grid grid-cols-[minmax(140px,22%)_1fr_1fr] gap-x-2 items-center">
      <span className="flex flex-row gap-x-2 items-center mr-2 whitespace-nowrap">
        {
          <FormattedTime
            durationObjectToFormat={requestedGrossTimeDurationObject}
            color="gray"
          />
        }
      </span>
    </div>
  );
};

const EffectiveRequestedDurationActivityEntry: ColumnDef<WorkingTimeModelDayActivityEntry> =
  {
    id: 'effectiveRequestedDurationActivityEntryCell',
    header: undefined,
    cell: ({ row }) => (
      <EffectiveRequestedDurationActivityEntryCell activityEntry={row} />
    ),
  };

export default EffectiveRequestedDurationActivityEntry;
