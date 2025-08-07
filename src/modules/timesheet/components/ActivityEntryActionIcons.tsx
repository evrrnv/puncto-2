'use client';

import { FC } from 'react';

import { Row } from '@tanstack/react-table';

import { TrashDelete } from '@/assets/icons';
import { Button, ElementWithTooltip } from '@/components';
import { ActivityEntryType, TimeSheetType } from '@/types';

import { useActivityEntryActions } from '../hooks/useActivityEntryActions';

import { AddTaskDialogOrDrawer } from './AddTaskDialogOrDrawer';
import { CommentDialogOrDrawer } from './CommentDialogOrDrawer';

import type { Option } from '@/types/ui';

type Props = {
  dayEntryId: string;
  activityEntryId: string;
  activityId: string;
  activityEntryData: ActivityEntryType;
  taskOptions: Option[];
  selectedTask: string;
  hasCommentField?: boolean;
  hasTaskField?: boolean;
  onTaskChange: (value: string) => void;
  dayEntryRowData: Row<TimeSheetType>;
};

const ActivityEntryActionIcons: FC<Props> = ({
  dayEntryId,
  activityEntryId,
  activityId,
  activityEntryData,
  taskOptions,
  selectedTask,
  hasCommentField = false,
  hasTaskField = false,
  onTaskChange,
  dayEntryRowData,
}) => {
  const { handleCommentChange, handleDelete } = useActivityEntryActions({
    dayEntryId,
    activityEntryId,
    activityEntryData,
  });

  if (!dayEntryRowData) {
    console.error(
      'ActivityEntryActionIcons: dayEntryRowData is missing! Cannot render AddTaskDialogOrDrawer.',
    );
    return null;
  }

  return (
    <div className="flex items-center justify-end gap-x-1 sm:gap-x-2">
      {hasTaskField && (
        <AddTaskDialogOrDrawer
          key={activityEntryId}
          taskOptions={taskOptions}
          selectedTask={selectedTask}
          onSelect={onTaskChange}
          activityEntryData={activityEntryData}
          activityId={activityId}
          activityEntryId={activityEntryId}
          dayEntryData={dayEntryRowData}
        />
      )}

      {hasCommentField && (
        <CommentDialogOrDrawer
          comment={activityEntryData.activityComment || ''}
          onChange={handleCommentChange}
        />
      )}

      <ElementWithTooltip tooltipText="Zeile löschen">
        <Button
          variant="expandedRowIcon"
          size="icon"
          onClick={(e) => {
            e.stopPropagation();
            handleDelete();
          }}
        >
          <TrashDelete
            strokecolor="hsl(var(--icon-expanded-stroke))"
            fillcolor="hsl(var(--icon-expanded-fill))"
            className="w-6 h-6"
          />
        </Button>
      </ElementWithTooltip>
    </div>
  );
};

export default ActivityEntryActionIcons;
