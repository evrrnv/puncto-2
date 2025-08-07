import { useDebouncedCallback } from '@/hooks/useDebouncedCallback';
import { useDrawer } from '@/hooks/useDrawer';
import { useTimeTracking } from '@/modules/timetracking/hooks/useTimeTracking';
import { ActivityEntryType } from '@/types';

import DeleteActivityEntryDrawer from '../components/DeleteActivityEntryDrawer';

import { useTimeSheetTable } from './useTimeSheetTable';

export const useActivityEntryActions = ({
  dayEntryId,
  activityEntryId,
  activityEntryData,
}: {
  dayEntryId: string;
  activityEntryId: string;
  activityEntryData: ActivityEntryType;
}) => {
  const { updateActivityEntryData, deleteActivityEntry } = useTimeSheetTable();
  const { openDrawer } = useDrawer();
  const { handleResetTimer } = useTimeTracking();

  const debouncedUpdate = useDebouncedCallback((...args: unknown[]) => {
    const newComment = args[0] as string;
    updateActivityEntryData({
      dayEntryId,
      activityEntryId,
      newData: {
        ...activityEntryData,
        activityComment: newComment,
      },
    });
  }, 500);

  const handleCommentChange = (newComment: string) => {
    debouncedUpdate(newComment);
  };

  const handleDelete = () => {
    openDrawer({
      content: (
        <DeleteActivityEntryDrawer
          dayEntryId={dayEntryId}
          activityEntryId={activityEntryId}
          onDelete={(confirmedDayId, confirmedActivityId) => {
            deleteActivityEntry({
              dayEntryId: confirmedDayId,
              activityEntryId: confirmedActivityId,
            });
            handleResetTimer();
          }}
        />
      ),
    });
  };

  return {
    handleCommentChange,
    handleDelete,
  };
};
