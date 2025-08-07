import { FC, useState } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';
import dayjs from 'dayjs';

import { Chip, CustomSelect, SingleDoubleRowText } from '@/components';
import { useAppData } from '@/hooks';
import { DataGridColumnHeader } from '@/modules/timesheet/components/TimeSheetColumnHeader';
import { getDayTypeIcon } from '@/modules/timesheet/utils/getDayTypeIcon';
import { TimeSheetType } from '@/types';
import { cn, isWeekend } from '@/utils';

import { useTimeSheetTable } from '../../hooks/useTimeSheetTable';

type DayTableDayEntryCellProps = {
  row: Row<TimeSheetType>;
};

const DayTableDayEntryCell: FC<DayTableDayEntryCellProps> = ({ row }) => {
  const { dayTypeOptions: dayTypeOptionsArray, organisationData } =
    useAppData();
  const dayDate = row.original.dayDate;
  const dayType =
    row.original.dayType ?? (isWeekend(dayDate) ? 'Wochenende' : 'Arbeitstag');
  const [dayTypeInput, setDayTypeInput] = useState(dayType || '');

  const { updateDayEntryData } = useTimeSheetTable();
  const isExpanded = row.getIsExpanded();

  const { dayTypeOptionsId } = organisationData;
  const { dayTypeOptions = [] } =
    dayTypeOptionsArray.find((dto) => dto.id === dayTypeOptionsId) || {};

  const handleDayTypeChange = (selected: unknown) => {
    const newValue = (selected as { value: string })?.value;
    setDayTypeInput(newValue);
    updateDayEntryData({
      dayEntryId: row.id,
      newData: { ...row.original, dayType: newValue },
    });
  };

  const selectOptions = dayTypeOptions.map((opt) => ({
    value: opt.id,
    label: opt.label,
  }));

  const currentSelected =
    selectOptions.find((opt) => opt.value === dayTypeInput) ?? null;


  return (
    <div className="flex flex-row items-center">
      {/* Date display */}
      <div
        className={cn(
          'flex flex-col gap-1 min-w-20 border-r pr-6 mr-4',
          isExpanded
            ? 'border-[hsl(var(--table-expanded-border))]/90'
            : 'border-[hsl(var(--table-expanded-border))]/60',
        )}
      >
        <SingleDoubleRowText
          text={[dayjs(dayDate).format('D MMM'), dayjs(dayDate).format('dddd')]}
        />
      </div>

      {/* Day type dropdown or plain text */}
      <div className="text-gray-600 ml-2 w-full">
        {isExpanded ? (
          <CustomSelect
            value={currentSelected}
            onChange={handleDayTypeChange}
            options={selectOptions}
            placeholder={dayTypeInput || 'Wählen...'}
            fullWidth
          />
        ) : (
          <Chip
            variant="outline"
            className="inline-flex items-center gap-x-1.5 px-2 py-1 font-medium w-auto"
          >
            {getDayTypeIcon(dayTypeInput)}
            {dayTypeInput}
          </Chip>
        )}
      </div>
    </div>
  );
};

const DayTableDayEntry: ColumnDef<TimeSheetType> = {
  id: 'dayTableDayEntry',
  header: ({ column }) => (
    <DataGridColumnHeader title="Tag" column={column} canHide={false} />
  ),
  enableSorting: true,
  cell: ({ row }) => <DayTableDayEntryCell row={row} />,
  meta: {
    headerTitle: 'Tag',
  },
};

export default DayTableDayEntry;
