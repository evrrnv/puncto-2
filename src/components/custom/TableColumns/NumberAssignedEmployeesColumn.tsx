import { FC } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';

import { useAppData } from '@/hooks';
import { WorkingTimeModelType } from '@/modules/timesheet/types';
import { countEmployeesWithWorkingTimeModel } from '@/modules/workingTimeModel/utils/countEmployeesWithWorkingTimeModel';

type NumberAssignedEmployeesColumnProps = {
  row: Row<WorkingTimeModelType>;
};

const NumberAssignedEmployeesColumnCell: FC<
  NumberAssignedEmployeesColumnProps
> = ({ row }) => {
  const { id } = row.original;

  const { userData, effectiveWorkingContractConditionsData } = useAppData();

  const result = countEmployeesWithWorkingTimeModel({
    users: userData,
    contracts: effectiveWorkingContractConditionsData,
    workingTimeModelId: id,
  });

  return (
    <div className="flex flex-row items-center">
      <span className="">{result} Mitarbeiter zugewiesen</span>
    </div>
  );
};

const NumberAssignedEmployeesColumn: ColumnDef<WorkingTimeModelType> = {
  id: 'firstName',
  header: () => <div className="flex flex-row gap-x-1">Mitarbeiter</div>,
  enableSorting: false,
  cell: ({ row }) => <NumberAssignedEmployeesColumnCell row={row} />,
  meta: {
    headerTitle: 'Employee Count',
  },
};

export default NumberAssignedEmployeesColumn;
