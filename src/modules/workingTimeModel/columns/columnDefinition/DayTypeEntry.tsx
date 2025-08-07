import { FC, useState } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';

import { CustomSelect } from '@/components';
import { useAppData } from '@/hooks';
import { useWorkingTimeModel } from '@/modules/timesheet/hooks/useWorkingTimeModel';
import { WorkingTimeModelDayType } from '@/modules/timesheet/types';
import { SelectOption } from '@/types';

type DayTypeEntryProps = {
  row: Row<WorkingTimeModelDayType>;
};

const DayTypeEntryCell: FC<DayTypeEntryProps> = ({ row }) => {
  const {
    dayTypeOptions: dayTypeOptionsArray,
    organisationData,
    isAdmin,
  } = useAppData();

  const {
    updateWorkingTimeModelDefinitionDayEntryData,
    readOnlyWorkingTimeModelDefinition,
  } = useWorkingTimeModel();

  const isWeekend =
    row.original.weekday === 'saturday' || row.original.weekday === 'sunday';

  const dayType =
    row.original.dayCatagory ?? (isWeekend ? 'Wochenende' : 'Arbeitstag');

  const [dayTypeInput, setDayTypeInput] = useState(dayType || '');

  const isExpanded = row.getIsExpanded();

  const { dayTypeOptionsId } = organisationData;
  const { dayTypeOptions = [] } =
    dayTypeOptionsArray.find((dto) => dto.id === dayTypeOptionsId) || {};

  const handleDayTypeChange = (selected: unknown) => {
    const newValue = (selected as SelectOption)?.value;
    setDayTypeInput(newValue);
    updateWorkingTimeModelDefinitionDayEntryData({
      dayEntryId: row.id,
      newData: { ...row.original, dayCatagory: newValue },
      setWorkingTimeModel: () => {},
    });
  };

  // Convert dayTypeOptions to SelectOption
  const selectOptions: SelectOption[] = dayTypeOptions.map((opt) => ({
    label: opt.label,
    value: opt.id,
  }));

  const selectedOption = selectOptions.find(
    (opt) => opt.value === dayTypeInput,
  );

  return (
    <div className="flex flex-row items-center min-w-30">
      <div className="text-gray-600 w-full max-w-48">
        {isExpanded && isAdmin && !readOnlyWorkingTimeModelDefinition ? (
          <CustomSelect
            value={selectedOption}
            onChange={handleDayTypeChange}
            options={selectOptions}
            placeholder={dayTypeInput || 'Wählen...'}
            fullWidth
          />
        ) : (
          <span>{selectedOption?.label}</span>
        )}
      </div>
    </div>
  );
};

const DayTypeEntryHeader = () => {
  const { readOnlyWorkingTimeModelDefinition } = useWorkingTimeModel();

  return (
    <div className="flex flex-row gap-x-1">
      <span>Kategorie</span>
      {readOnlyWorkingTimeModelDefinition && (
        <span className="text-gray-600 font-light text-xs self-center">
          und
        </span>
      )}
      {readOnlyWorkingTimeModelDefinition && <span>Uhrzeit / Dauer</span>}
    </div>
  );
};

const DayTypeEntry: ColumnDef<WorkingTimeModelDayType> = {
  id: 'dayTableDayTypeEntry',
  header: DayTypeEntryHeader,
  enableSorting: false,
  cell: ({ row }) => <DayTypeEntryCell row={row} />,
  meta: {
    headerTitle: 'Kategorie',
  },
};

export default DayTypeEntry;
