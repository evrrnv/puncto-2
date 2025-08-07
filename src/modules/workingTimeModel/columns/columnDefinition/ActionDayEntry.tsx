import { FC } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';

import * as Icons from '@/assets/icons';
import { ElementWithTooltip, IconButton } from '@/components';
import { useDrawer, useAppData } from '@/hooks';
import { useWorkingTimeModel } from '@/modules/timesheet/hooks/useWorkingTimeModel';
import { WorkingTimeModelDayType } from '@/modules/timesheet/types';

import CopyActivityEntriesDrawer from '../../components/CopyActivityEntriesDrawer';
import DeleteActivityEntriesOfDayDrawer from '../../components/DeleteActivityEntriesOfDayDrawer';

type ActionDayEntryCellProps = {
  row: Row<WorkingTimeModelDayType>;
};

const ActionDayEntryCell: FC<ActionDayEntryCellProps> = ({ row }) => {
  const dayEntryId = row.id;
  const isDisabled = !row.original.workingTimeModelDayActivityEntries?.length;
  const isExpanded = row.getIsExpanded();

  const { userData } = useAppData();
  const isAdmin = userData[0]?.isAdmin;

  const {
    toggleRowExpanded,
    deleteWorkingTimeModelDefinitionActivityEntriesForDay,
    copyWorkingTimeModelDefinitionActivityEntriesToAllDays,
  } = useWorkingTimeModel();

  const { openDrawer } = useDrawer();

  const strokeColor = isExpanded
    ? 'hsl(var(--icon-expanded-stroke))'
    : 'hsl(var(--icon-stroke))';

  const fillColor = isExpanded
    ? 'hsl(var(--icon-expanded-fill))'
    : 'hsl(var(--icon-fill))';

  return (
    <div className="flex items-center justify-end gap-x-6 w-full">
      {isAdmin && row.index === 0 && (
        <ElementWithTooltip tooltipText="Tag kopieren">
          <IconButton
            className="!p-0"
            icon={
              <Icons.CopyPaste
                className="w-6 h-6"
                strokecolor={strokeColor}
                fillcolor={fillColor}
              />
            }
            onClick={() => {
              if (!dayEntryId) {
                console.error('Parent row ID is missing!');
                return;
              }

              openDrawer({
                content: (
                  <CopyActivityEntriesDrawer
                    dayEntryId={dayEntryId}
                    onAction={() =>
                      copyWorkingTimeModelDefinitionActivityEntriesToAllDays({
                        dayEntryId: row.original.weekday,
                        setWorkingTimeModel: () => {},
                      })
                    }
                  />
                ),
              });
            }}
          />
        </ElementWithTooltip>
      )}

      <ElementWithTooltip tooltipText="Tag bearbeiten">
        <IconButton
          className="!p-0"
          icon={
            isAdmin ? (
              <Icons.PenEdit
                className="w-6 h-6"
                strokecolor={strokeColor}
                fillcolor={fillColor}
              />
            ) : (
              <Icons.EyeOpen className="w-6 h-6" strokecolor={strokeColor} />
            )
          }
          onClick={() => toggleRowExpanded(row.id)}
        />
      </ElementWithTooltip>

      {isAdmin && (
        <ElementWithTooltip tooltipText="Tag zurücksetzen">
          <IconButton
            className="!p-0"
            icon={
              <Icons.Erase
                className="w-6 h-6"
                strokecolor={strokeColor}
                fillcolor={fillColor}
              />
            }
            disabled={isDisabled}
            onClick={() => {
              if (!dayEntryId) {
                console.error('Parent row ID is missing!');
                return;
              }

              openDrawer({
                content: (
                  <DeleteActivityEntriesOfDayDrawer
                    dayEntryId={row.original.weekday}
                    onDelete={() =>
                      deleteWorkingTimeModelDefinitionActivityEntriesForDay({
                        dayEntryId: row.original.weekday,
                        setWorkingTimeModel: () => {},
                      })
                    }
                  />
                ),
              });
            }}
          />
        </ElementWithTooltip>
      )}
    </div>
  );
};

const ActionDayEntry: ColumnDef<WorkingTimeModelDayType> = {
  id: 'actionDayEntry',
  accessorKey: 'ActionDayEntry',
  header: 'Aktion',
  cell: ({ row }) => <ActionDayEntryCell row={row} />,
};

export default ActionDayEntry;
