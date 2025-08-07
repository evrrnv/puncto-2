'use client';

import { FocusScope } from '@radix-ui/react-focus-scope';
import { Row } from '@tanstack/react-table';
import { LayoutList } from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  ElementWithTooltip,
} from '@/components';
import { Button, Combobox, DialogDescription } from '@/components/ui';
import { useDrawer } from '@/hooks';
import { ActivityEntryType, TimeSheetType } from '@/types';

import { AddTaskDrawer } from './AddTaskDrawer';

import type { Option } from '@/types/ui';

type Props = {
  taskOptions: Option[];
  selectedTask: string;
  onSelect: (value: string) => void;
  activityEntryData: ActivityEntryType;
  activityId: string;
  activityEntryId: string;
  dayEntryData: Row<TimeSheetType>;
};

export const AddTaskDialogOrDrawer = ({
  taskOptions,
  selectedTask,
  onSelect,
  activityId,
  activityEntryId,
  dayEntryData,
}: Props) => {
  const { openDrawer } = useDrawer();

  const handleOpenTaskCreator = () => {
    openDrawer({
      id: 'create-task',
      content: (
        <AddTaskDrawer
          dayEntryId={dayEntryData.id}
          activityEntryId={activityEntryId}
          activityId={activityId}
          onTaskCreated={(taskLabel) => {
            onSelect(taskLabel);
          }}
        />
      ),
    });
  };

  const handleTaskSelect = (value: string) => {
    if (value === 'add-task') {
      handleOpenTaskCreator();
    } else {
      onSelect(value);
    }
  };

  // const content = (
  //   <div className="py-4 px-0">
  //     <FocusScope loop trapped={false}>
  //       <Combobox
  //         options={taskOptions}
  //         value={selectedTask}
  //         onChange={handleTaskSelect}
  //         placeholder="Aufgabe auswählen"
  //       />
  //     </FocusScope>
  //   </div>
  // );

  const TriggerButton = (
    <Button variant="expandedRowIcon" size="icon" className="p-1.5">
      <ElementWithTooltip tooltipText="Aufgabe auswählen">
        <LayoutList className="h-5 w-5" strokeWidth={1.5} />
      </ElementWithTooltip>
    </Button>
  );

  return (
    <Dialog>
      <DialogTrigger asChild>{TriggerButton}</DialogTrigger>
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
        onPointerDownOutside={(e) => e.preventDefault()}
      >
        <div className="space-y-4">
          <DialogHeader className="text-left">
            <DialogTitle className="text-lg font-semibold">
              Aufgabe verwalten
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground mt-1">
              Wählen oder erstellen Sie eine Aufgabe für diesen Eintrag.
            </DialogDescription>
          </DialogHeader>

          <FocusScope loop trapped={false}>
            <Combobox
              options={taskOptions}
              value={selectedTask}
              onChange={handleTaskSelect}
              placeholder="Aufgabe auswählen"
            />
          </FocusScope>
        </div>
      </DialogContent>
    </Dialog>
  );
};
