import { FC } from 'react';

import { Button, DrawerClose, DrawerTitle, Text } from '@/components';
import { useDrawer } from '@/hooks/useDrawer';

type DeleteActivityEntryDrawerProps = {
  dayEntryId: string;
  activityEntryId: string;
  onDelete: (dayEntryId: string, activityEntryId: string) => void;
};

const DeleteActivityEntryDrawer: FC<DeleteActivityEntryDrawerProps> = ({
  dayEntryId,
  activityEntryId,
  onDelete,
}) => {
  const { closeAllDrawers } = useDrawer();

  const handleSubmit = () => {
    if (!dayEntryId) {
      console.error('Parent row ID is missing!');
      return;
    }

    onDelete(dayEntryId, activityEntryId);

    closeAllDrawers();
  };

  return (
    <>
      <div className="p-4">
        <DrawerTitle className="mb-4">Zeile entfernen</DrawerTitle>
        <Text size="sm" variant="subtle" className="mb-4">
          Möchten Sie diese Zeile wirklich entfernen? Diese Aktion kann nicht
          rückgängig gemacht werden.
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

export default DeleteActivityEntryDrawer;
