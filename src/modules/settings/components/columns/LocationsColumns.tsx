import { ColumnDef } from '@tanstack/react-table';

import {
  ActionColumn,
  AddressColumn,
  StatusColumn,
  TextColumn,
} from '@/components';
import { GenericTableColumnDefinitionParams } from '@/context/GenericTableProvider';
import { Branch } from '@/modules/timesheet/types';

export const getLocationsColumns = ({
  onDelete,
  onToggleStatus,
  onDuplication,
}: GenericTableColumnDefinitionParams): ColumnDef<Branch>[] => [
  AddressColumn,
  TextColumn('type', 'Kategorie'),
  StatusColumn({
    onToggle: onToggleStatus ?? (() => {}),
    activeKey: 'isActive',
  }),
  ActionColumn({
    tableItemsId: 'locationId',
    onDelete,
    onDuplication,
    showSettings: true,
  }) as ColumnDef<Branch>,
];
