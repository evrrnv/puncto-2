import { ColumnDef } from '@tanstack/react-table';

import { ActionColumn, StatusColumn } from '@/components';
import EmployeeNameColumn from '@/components/custom/TableColumns/EmployeeNameColumn';
import { GenericTableColumnDefinitionParams } from '@/context/GenericTableProvider';
import { UserType } from '@/modules/timesheet/types';

export const getWorkingTimeModelEmployeeOverviewColumns = ({
  onDelete,
  onToggleStatus,
  onDuplication,
}: GenericTableColumnDefinitionParams): ColumnDef<UserType>[] => [
  EmployeeNameColumn,
  StatusColumn({
    onToggle: onToggleStatus ?? (() => {}),
    activeKey: 'isActive',
  }),
  ActionColumn({
    tableItemsId: 'employeeId',
    onDelete,
    showDelete: false,
    onDuplication,
    showSettings: true,
  }) as ColumnDef<UserType>,
];
