import { FC } from 'react';

import { DrawerClose, DrawerTitle, Button, Text } from '@/components';
import { useDrawer } from '@/hooks/useDrawer';
import { useWorkingTimeModel } from '@/modules/timesheet/hooks/useWorkingTimeModel';

type DeleteActivityEntriesOfDayProps = {
  dayEntryId: string;
  onDelete: (dayEntryId: string) => void;
};

const DeleteActivityEntriesOfDayDrawer: FC<DeleteActivityEntriesOfDayProps> = ({
  dayEntryId,
  onDelete,
}) => {
  const { closeAllDrawers } = useDrawer();

  const { setExpanded } = useWorkingTimeModel();

  const handleSubmit = () => {
    if (!dayEntryId) {
      console.error('Parent row ID is missing!');
      return;
    }

    onDelete(dayEntryId);
    setExpanded((prev) => ({
      ...(typeof prev === 'object' && prev !== null ? prev : {}),
      [dayEntryId]: false,
    }));

    closeAllDrawers();
  };

  return (
    <>
      <div className="p-4">
        <DrawerTitle className="mb-4">Tag zurücksetzen</DrawerTitle>
        <Text size="sm" variant="subtle" className="mb-4">
          Möchten Sie alle Aktivitäten an diesem Tag wirklich entfernen? Diese
          Aktion kann nicht rückgängig gemacht werden.
        </Text>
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

export default DeleteActivityEntriesOfDayDrawer;
