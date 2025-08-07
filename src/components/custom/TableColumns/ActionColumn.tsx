'use client';

import { useMemo } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';

import * as Icons from '@/assets/icons';
import { ElementWithTooltip } from '@/components';
import { useAppData } from '@/hooks';
import { useDrawer } from '@/hooks/useDrawer';
import { useSluggedClickHandler } from '@/modules/settings/hooks/useSluggedClickHandler';
import ActivityEntryActionIcons from '@/modules/timesheet/components/ActivityEntryActionIcons';
import { useTimeSheetTable } from '@/modules/timesheet/hooks/useTimeSheetTable';
import { ActivityEntryType, TimeSheetType } from '@/types';

import DeleteContract from './Action/DeleteContract';
import DuplicateContract from './Action/DuplicateContract';

type ActionColumnProps = {
  onDelete: (id: string, subId?: string) => void;
  onDuplication?: (id: string) => void;
  showSettings?: boolean;
  allowDuplication?: boolean;
  allowTask?: boolean;
  allowComment?: boolean;
  tableItemsId?: string;
  showDelete?: boolean;
};

const ActionCell = <T extends { id: string }>({
  row,
  onDelete,
  onDuplication,
  showSettings = false,
  allowDuplication = false,
  allowTask = false,
  allowComment = false,
  tableItemsId,
  showDelete = true,
}: {
  row: Row<T>;
} & ActionColumnProps) => {
  const { userData, organisationData, activityTypes } = useAppData();
  const isAdmin = userData?.[0]?.isAdmin;
  const { openDrawer } = useDrawer();
  const { updateActivityEntryData } = useTimeSheetTable();

  const activityEntryData = row.original as unknown as ActivityEntryType;
  const parentRow = row.getParentRow() as Row<TimeSheetType> | undefined;

  const { handleClick } = useSluggedClickHandler({
    row,
    slugKeyName: tableItemsId,
  });

  // if (!parentRow) return null;

  const dayEntryId = parentRow?.id;
  const activityEntryId = activityEntryData.id;
  const activityId = activityEntryData.activityId;

  const { activityTypesId } = organisationData;
  const matchingActivity = activityTypes
    .find((group) => group.id === activityTypesId)
    ?.activityTypes?.find((a) => a.id === activityId);

  const hasCommentField =
    allowComment && !!matchingActivity?.showActivityCommentTextarea;
  const hasTaskField =
    allowTask && !!matchingActivity?.showActivityTaskSelectField;
  const isTaskListExtendable =
    organisationData?.project?.[0]?.isActivityTaskListExtendable;

  const selectedTask =
    activityEntryData.activityTask?.find((t) => t.selected)?.label || '';

  const taskOptions = useMemo(() => {
    const baseTasks =
      activityEntryData.activityTask?.map((task) => ({
        ...task,
        label: task.label,
        value: task.label,
      })) ?? [];

    return isTaskListExtendable
      ? [...baseTasks, { label: '+ Aufgabe hinzufügen', value: 'add-task' }]
      : baseTasks;
  }, [activityEntryData.activityTask, isTaskListExtendable]);

  const handleTaskChange = (value: string) => {
    if (!dayEntryId) return;
    const updatedTasks = activityEntryData.activityTask?.map((task) => ({
      ...task,
      selected: task.label === value,
    }));

    updateActivityEntryData({
      dayEntryId,
      activityEntryId,
      newData: { ...activityEntryData, activityTask: updatedTasks },
    });
  };

  const handleSettingsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleClick();
  };

  return (
    <div className="flex items-center justify-end gap-x-2">
      {parentRow && (
        <ActivityEntryActionIcons
          dayEntryId={dayEntryId ?? ''}
          activityEntryId={activityEntryId}
          activityId={activityId}
          activityEntryData={activityEntryData}
          taskOptions={taskOptions}
          selectedTask={selectedTask}
          hasTaskField={hasTaskField}
          hasCommentField={hasCommentField}
          onTaskChange={handleTaskChange}
          dayEntryRowData={parentRow}
        />
      )}
      {isAdmin && (
        <>
          {showSettings && (
            <ElementWithTooltip tooltipText="Einstellungen">
              <span>
                <Icons.SettingsCircle
                  strokecolor="hsl(var(--icon-stroke))"
                  fillcolor="hsl(var(--icon-fill))"
                  className="w-5 h-5 hover:scale-110 cursor-pointer"
                  onClick={handleSettingsClick}
                />
              </span>
            </ElementWithTooltip>
          )}
          {allowDuplication && (
            <ElementWithTooltip tooltipText="Vertrag duplizieren">
              <span>
                <Icons.CopyPaste
                  strokecolor="hsl(var(--icon-stroke))"
                  fillcolor="hsl(var(--icon-fill))"
                  className="w-5 h-5 hover:scale-110 cursor-pointer"
                  onClick={(e) => {
                    e?.stopPropagation();
                    openDrawer({
                      content: (
                        <DuplicateContract
                          contractId={activityEntryId}
                          onDuplication={onDuplication}
                        />
                      ),
                    });
                  }}
                />
              </span>
            </ElementWithTooltip>
          )}
          {showDelete && (
            <ElementWithTooltip tooltipText="Löschen">
              <span>
                <Icons.TrashDelete
                  strokecolor="hsl(var(--icon-stroke))"
                  fillcolor="hsl(var(--icon-fill))"
                  className="w-5 h-5 hover:scale-110 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    openDrawer({
                      content: (
                        <DeleteContract
                          rowId={activityEntryId}
                          onDelete={() =>
                            onDelete(dayEntryId ?? '', activityEntryId)
                          }
                        />
                      ),
                    });
                  }}
                />
              </span>
            </ElementWithTooltip>
          )}
        </>
      )}
    </div>
  );
};

const ActionColumn = ({
  onDelete,
  tableItemsId,
  ...rest
}: ActionColumnProps): ColumnDef<ActivityEntryType> => ({
  id: 'action',
  header: 'Aktion',
  cell: ({ row }) => {
    // Only render ActionCell for activity entries (child rows)
    // if (row.depth !== 1) return null;
    return (
      <ActionCell
        row={row}
        onDelete={onDelete}
        tableItemsId={tableItemsId}
        {...rest}
      />
    );
  },
});

export default ActionColumn;
