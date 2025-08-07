'use client';

import { FC, useMemo } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';
import { nanoid } from 'nanoid';

import { useAppData } from '@/hooks';
import ActivityEntryActionIcons from '@/modules/timesheet/components/ActivityEntryActionIcons';
import { useTimeSheetTable } from '@/modules/timesheet/hooks/useTimeSheetTable';
import { TaskType } from '@/modules/timesheet/types';
import { ActivityEntryType, Option, TimeSheetType } from '@/types';

const ActionTableActivityEntryCell: FC<{ row: Row<ActivityEntryType> }> = ({
  row,
}) => {
  const {
    organisationData,
    activityTypes,
    taskData: tasksData,
    timeSheetData,
    setTaskData,
  } = useAppData();

  const { updateActivityEntryData } = useTimeSheetTable();

  const originalDayEntryId = row.getParentRow()?.id;
  const originalActivityEntryId = row.original.id;

  const dayEntryDataFromStore = useMemo(() => {
    return timeSheetData.find((entry) => entry.id === originalDayEntryId);
  }, [timeSheetData, originalDayEntryId]);

  const latestActivityEntry = useMemo(() => {
    if (!dayEntryDataFromStore) return null;
    return dayEntryDataFromStore.activityEntry?.find(
      (entry) => entry.id === originalActivityEntryId,
    );
  }, [dayEntryDataFromStore, originalActivityEntryId]);

  const selectedTask = useMemo(() => {
    if (!latestActivityEntry) return '';
    return (
      latestActivityEntry.activityTask?.find((t) => t.selected)?.label || ''
    );
  }, [latestActivityEntry]);

  const isTaskListExtendable =
    organisationData?.project?.[0]?.isActivityTaskListExtendable;

  const taskOptions = useMemo(() => {
    if (!latestActivityEntry) return [];

    const localTasks = latestActivityEntry.activityTask ?? [];

    const baseTasks: Option[] = localTasks.map((task) => ({
      label: task.label,
      value: task.label,
    }));

    const globalTasks: Option[] = (tasksData ?? [])
      .filter(
        (globalTask) =>
          !baseTasks.some((bt) => bt.value === globalTask.assignment),
      )
      .map((task) => ({
        label: task.assignment,
        value: task.assignment,
      }));

    const combined = [...baseTasks, ...globalTasks];

    // keep selected item on top
    combined.sort((a, b) => {
      if (a.value === selectedTask) return -1;
      if (b.value === selectedTask) return 1;
      return a.label.localeCompare(b.label);
    });

    if (
      isTaskListExtendable &&
      !combined.some((opt) => opt.value === 'add-task')
    ) {
      combined.push({
        label: 'Aufgabe hinzufügen',
        value: 'add-task',
        isAddTask: true,
      });
    }

    return combined;
  }, [latestActivityEntry, tasksData, selectedTask, isTaskListExtendable]);

  if (!dayEntryDataFromStore) return null;
  if (!latestActivityEntry) return null;

  const activityId = latestActivityEntry.activityId;
  const { activityTypesId } = organisationData;

  const matchingActivity = activityTypes
    .find((group) => group.id === activityTypesId)
    ?.activityTypes?.find((a) => a.id === activityId);

  const hasCommentField = !!matchingActivity?.showActivityCommentTextarea;
  const hasTaskField = !!matchingActivity?.showActivityTaskSelectField;

  const handleTaskChange = (value: string) => {
    if (value === 'add-task' || !value.trim()) return;

    const currentTasks = latestActivityEntry.activityTask ?? [];

    const isAlreadySelected = currentTasks.some(
      (t) => t.label === value && t.selected,
    );
    if (isAlreadySelected) return;

    const exists = currentTasks.some((t) => t.label === value);

    const updatedTasks = exists
      ? currentTasks.map((t) => ({
          ...t,
          selected: t.label === value,
        }))
      : [
          ...currentTasks.map((t) => ({ ...t, selected: false })),
          { id: nanoid(), label: value, selected: true },
        ];

    updateActivityEntryData({
      dayEntryId: dayEntryDataFromStore.id,
      activityEntryId: latestActivityEntry.id,
      newData: { ...latestActivityEntry, activityTask: updatedTasks },
    });

    const existsGlobally = tasksData.some((t) => t.assignment === value);
    if (!existsGlobally) {
      setTaskData((prev: TaskType[]) => [
        ...prev,
        {
          id: nanoid(),
          assignment: value,
          validity: 'Organisation',
          isActive: true,
        },
      ]);
    }
  };

  return (
    <ActivityEntryActionIcons
      dayEntryId={dayEntryDataFromStore.id}
      activityEntryId={latestActivityEntry.id}
      activityId={activityId}
      activityEntryData={latestActivityEntry}
      taskOptions={taskOptions}
      selectedTask={selectedTask}
      hasTaskField={hasTaskField}
      hasCommentField={hasCommentField}
      onTaskChange={handleTaskChange}
      dayEntryRowData={dayEntryDataFromStore as unknown as Row<TimeSheetType>}
    />
  );
};

const ActionTableActivityEntry: ColumnDef<ActivityEntryType> = {
  accessorKey: 'actionTableActivityEntry',
  id: 'action',
  header: 'Aktion',
  cell: ({ row }) => <ActionTableActivityEntryCell row={row} />,
};

export default ActionTableActivityEntry;
