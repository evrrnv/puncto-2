'use client';

import { FC, useState } from 'react';

import { nanoid } from 'nanoid';

import { DrawerClose, DrawerTitle, Button, Input, Text } from '@/components';
import { useAppData } from '@/hooks';
import { useDrawer } from '@/hooks/useDrawer';
import { useTimeSheetTable } from '@/modules/timesheet/hooks/useTimeSheetTable';
import { TaskType } from '@/modules/timesheet/types';
import { ActivityEntryType, TimeSheetType } from '@/types';

type AddTaskDrawerProps = {
  dayEntryId: string;
  activityEntryId: string;
  activityId: string;
  onTaskCreated?: (taskLabel: string) => void;
};

const AddTaskDrawer: FC<AddTaskDrawerProps> = ({
  dayEntryId,
  activityEntryId,
  onTaskCreated,
}) => {
  const [taskInput, setTaskInput] = useState('');
  const { closeAllDrawers } = useDrawer();
  const { updateDayEntryData } = useTimeSheetTable();
  const { timeSheetData, taskData: tasksData, setTaskData } = useAppData();

  const handleSubmit = () => {
    const trimmed = taskInput.trim();
    if (!trimmed) {
      console.log('Task input is empty.');
      return;
    }

    const currentDayEntry = timeSheetData.find(
      (entry) => entry.id === dayEntryId,
    );
    if (!currentDayEntry) {
      console.error('Current day entry not found in store for ID:', dayEntryId);
      return;
    }

    const newTaskEntry = {
      id: nanoid(),
      label: trimmed,
      selected: true,
    };

    const updatedActivityEntries: ActivityEntryType[] = (
      currentDayEntry.activityEntry ?? []
    ).map((entry) => {
      if (entry.id === activityEntryId) {
        const updatedTasks =
          entry.activityTask?.map((t) => ({ ...t, selected: false })) ?? [];
        return {
          ...entry,
          activityTask: [...updatedTasks, newTaskEntry],
        };
      }
      return entry;
    });

    const updatedDayEntry: TimeSheetType = {
      ...currentDayEntry,
      activityEntry: updatedActivityEntries,
    };

    updateDayEntryData({
      dayEntryId: currentDayEntry.id,
      newData: updatedDayEntry,
    });

    const existingGlobalTask = tasksData.find(
      (task) => task.assignment === trimmed,
    );
    if (!existingGlobalTask) {
      const globalNewTask: TaskType = {
        id: nanoid(),
        assignment: trimmed,
        validity: 'Organisation',
        isActive: true,
      };
      setTaskData((prevTasksData: TaskType[]) => [
        ...prevTasksData,
        globalNewTask,
      ]);
    }

    onTaskCreated?.(trimmed);

    setTaskInput('');
    closeAllDrawers();
  };

  return (
    <>
      <div className="p-4">
        <DrawerTitle className="mb-4">Neue Aufgabe hinzufügen</DrawerTitle>
        <Text size="sm" variant="subtle" className="mb-4">
          Erstellen Sie eine individuelle Aufgabe nach Ihren Bedürfnissen.
        </Text>
      </div>

      <div className="px-4 pb-4">
        <Input
          placeholder="Aufgabe eingeben ..."
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />
      </div>

      <div className="px-4 pb-4 flex gap-2">
        <DrawerClose asChild>
          <Button variant="outline">Schließen</Button>
        </DrawerClose>
        <Button variant="default" onClick={handleSubmit}>
          Bestätigen
        </Button>
      </div>
    </>
  );
};

export { AddTaskDrawer };
