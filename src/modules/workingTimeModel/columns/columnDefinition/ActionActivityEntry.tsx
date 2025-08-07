import { FC } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';

import * as Icons from '@/assets/icons';
import { ElementWithTooltip } from '@/components';
import { useAppData, useDrawer } from '@/hooks';
import DeleteActivityEntryDrawer from '@/modules/timesheet/components/DeleteActivityEntryDrawer';
import { useWorkingTimeModel } from '@/modules/timesheet/hooks/useWorkingTimeModel';
import {
  WorkingTimeModelDayActivityEntry,
  WorkingTimeModelDayType,
} from '@/modules/timesheet/types';
import { useTimeTracking } from '@/modules/timetracking/hooks/useTimeTracking';

type ActionActivityEntryCellProps = {
  row: Row<WorkingTimeModelDayActivityEntry>;
};

const ActionActivityEntryCell: FC<ActionActivityEntryCellProps> = ({ row }) => {
  const { isAdmin } = useAppData();

  const { handleResetTimer } = useTimeTracking();

  const { deleteWorkingTimeModelDefinitionActivityEntry } =
    useWorkingTimeModel();

  const dayEntryRow = row.getParentRow() as
    | Row<WorkingTimeModelDayType>
    | undefined;

  const dayEntryId = dayEntryRow?.original.weekday;

  const { openDrawer } = useDrawer();

  const onActivityEntryDelete = (
    dayEntryId: string,
    activityEntryId: string,
  ) => {
    deleteWorkingTimeModelDefinitionActivityEntry({
      dayEntryId,
      activityEntryId,
      workingTimeModelId: '',
    });
    handleResetTimer();
  };

  return isAdmin ? (
    <ElementWithTooltip tooltipText="Zeile löschen">
      <span>
        <Icons.TrashDelete
          strokecolor="hsl(var(--icon-expanded-stroke))"
          fillcolor="hsl(var(--icon-expanded-fill))"
          className="w-6 h-6 hover:scale-110 cursor-pointer "
          onClick={(e) => {
            e.stopPropagation();
            if (dayEntryId) {
              openDrawer({
                content: (
                  <DeleteActivityEntryDrawer
                    dayEntryId={dayEntryId}
                    activityEntryId={row.original.id}
                    onDelete={onActivityEntryDelete}
                  />
                ),
              });
            } else {
              console.error('Parent row ID is missing!');
            }
          }}
        />
      </span>
    </ElementWithTooltip>
  ) : null;
};

const ActionActivityEntry: ColumnDef<WorkingTimeModelDayActivityEntry> = {
  accessorKey: 'actionTableActivityEntry',
  id: 'action',
  header: 'Aktion',
  cell: ({ row }) => <ActionActivityEntryCell row={row} />,
};

export default ActionActivityEntry;
