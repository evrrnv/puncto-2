import { ColumnDef, Row } from '@tanstack/react-table';
import { SingleValue, MultiValue } from 'react-select';

import { CustomSelect } from '@/components';
import { DataGridColumnHeader } from '@/modules/timesheet/components/TimeSheetColumnHeader';
import { useTimeSheetTable } from '@/modules/timesheet/hooks/useTimeSheetTable';
import { StatusOptions } from '@/modules/timesheet/TimeSheetData';
import { TimeSheetType, SelectOption } from '@/types';

interface StatusCellProps {
  row: Row<TimeSheetType>;
}

const StatusCell = ({ row }: StatusCellProps) => {
  const { updateDayEntryData } = useTimeSheetTable();

  const currentStatus = row.original.status;

  const currentOption =
    StatusOptions.find(
      (option) =>
        option.label.toLowerCase() === currentStatus?.label?.toLowerCase(),
    ) || StatusOptions[0];

  const handleStatusChange = (
    selected: SingleValue<SelectOption> | MultiValue<SelectOption>,
  ) => {
    if (selected && !Array.isArray(selected)) {
      const selectedOption = selected as SelectOption;
      const statusOption = StatusOptions.find(
        (opt) => opt.id === selectedOption.value,
      );

      if (statusOption) {
        const newStatus = {
          label: statusOption.label,
          variant: statusOption.variant,
        };

        updateDayEntryData({
          dayEntryId: row.id,
          newData: { ...row.original, status: newStatus },
        });
      }
    }
  };

  // Convert StatusOptions to SelectOption format for CustomSelect
  const statusSelectOptions: SelectOption[] = StatusOptions.map((option) => ({
    value: option.id,
    label: option.label,
  }));

  return (
    <div className="relative">
      <CustomSelect
        value={
          currentOption
            ? { value: currentOption.id, label: currentOption.label }
            : null
        }
        onChange={handleStatusChange}
        options={statusSelectOptions}
      />
    </div>
  );
};

const StatusTableDayEntry: ColumnDef<TimeSheetType> = {
  accessorFn: (row) => row.status,
  id: 'statusTableDayEntry',
  header: ({ column }) => (
    <DataGridColumnHeader title="Status" column={column} canHide={false} />
  ),
  /*   enableSorting: true, */

  cell: (info) => <StatusCell row={info.row} />,
  meta: {
    /*    headerClassName: "min-w-[130px]", */
  },
};

export default StatusTableDayEntry;
