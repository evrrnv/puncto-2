import { FC } from 'react';

import { ColumnDef, Row, Table } from '@tanstack/react-table';
import dayjs from 'dayjs';
import isoWeek from 'dayjs/plugin/isoWeek';

import { Text } from '@/components';
import { useWorkingTimeModel } from '@/modules/timesheet/hooks/useWorkingTimeModel';
import { WorkingTimeModelDayType } from '@/modules/timesheet/types';
import { calculateWorkingTimeModelDuration } from '@/modules/timesheet/utils/calculateWorkingTimeModelDuration';
import { formatDurationToHoursMinutes } from '@/utils/times/timeFormatting/formatDurationToHoursMinutes ';

dayjs.extend(isoWeek);

interface IEffectiveRequestedDurationDayEntryProps {
  row: Row<WorkingTimeModelDayType>;
}

const EffectiveRequestedDurationDayEntryCell: FC<
  IEffectiveRequestedDurationDayEntryProps
> = ({ row }) => {
  const weekday = row.original.weekday;

  const { workingTimeModelDefinition } = useWorkingTimeModel();

  const requestedGrossTimeDuration = calculateWorkingTimeModelDuration({
    billableType: 'billable',
    weekday: weekday,
    workingTimeModel: workingTimeModelDefinition,
  });

  const requestedGrossTimeDurationObject =
    requestedGrossTimeDuration !== null
      ? dayjs.duration(requestedGrossTimeDuration, 'minutes')
      : dayjs.duration(0);

  return (
    <div className="flex flex-row gap-x-2 items-center font-normal text-gray-700 min-w-40">
      {requestedGrossTimeDuration !== null
        ? formatDurationToHoursMinutes(requestedGrossTimeDurationObject)
        : '--'}
      <span className="text-gray-600 font-light text-xs self-center">
        (bezahlt)
      </span>
    </div>
  );
};

interface FooterProps {
  table: Table<WorkingTimeModelDayType>;
}
const EffectiveRequestedDurationFooter: FC<FooterProps> = ({ table }) => {
  const { workingTimeModelDefinition } = useWorkingTimeModel();

  const totalPaidMinutes = table.getRowModel().rows.reduce((sum, row) => {
    const weekday = row.original.weekday;
    const duration = calculateWorkingTimeModelDuration({
      billableType: 'billable',
      weekday: weekday,
      workingTimeModel: workingTimeModelDefinition,
    });

    return sum + (duration ?? 0);
  }, 0);

  const formatted = formatDurationToHoursMinutes(
    dayjs.duration(totalPaidMinutes, 'minutes'),
  );

  return (
    <>
      <Text size="sm" variant="subtle">
        {formatted}
      </Text>
    </>
  );
};

const EffectiveRequestedDurationDayEntry: ColumnDef<WorkingTimeModelDayType> = {
  id: 'effectiveRequestedDurationDayEntry',
  header: () => <div className="flex flex-row">Anrechenbar / Bezahlt</div>,
  enableSorting: false,
  cell: (row) => <EffectiveRequestedDurationDayEntryCell row={row.row} />,
  footer: (props) => <EffectiveRequestedDurationFooter table={props.table} />,
  meta: {
    headerTitle: 'Erfasste und geplante effektive Zeit',
  },
};

export default EffectiveRequestedDurationDayEntry;
