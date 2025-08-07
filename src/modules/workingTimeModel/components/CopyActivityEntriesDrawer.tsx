import { FC } from 'react';

import { DrawerClose, DrawerTitle, Button, Text } from '@/components';
import { useDrawer } from '@/hooks/useDrawer';
import { useWorkingTimeModel } from '@/modules/timesheet/hooks/useWorkingTimeModel';

type CopyActivityEntriesDrawerProps = {
  dayEntryId: string;
  onAction: (dayEntryId: string) => void;
};

const CopyActivityEntriesDrawer: FC<CopyActivityEntriesDrawerProps> = ({
  dayEntryId,
  onAction,
}) => {
  const { closeAllDrawers } = useDrawer();

  const { expandAllRows } = useWorkingTimeModel();

  const handleSubmit = () => {
    if (!dayEntryId) {
      console.error('Parent row ID is missing!');
      return;
    }

    onAction(dayEntryId);
    expandAllRows();
    closeAllDrawers();
  };

  return (
    <>
      <div className="p-4">
        <DrawerTitle className="mb-4">
          Einträge von diesem Tag übernehmen
        </DrawerTitle>
        <Text size="sm" variant="subtle" className="mb-4">
          Möchten Sie alle Aktivitäten dieses Tages durch die Einträge des
          ersten Wochentags ersetzen? Bereits vorhandene Einträge werden dabei
          überschrieben. Diese Aktion kann nicht rückgängig gemacht werden.
        </Text>
      </div>
      <div className="px-4 pb-4 flex gap-2">
        <DrawerClose asChild>
          <Button variant="outline">Abbrechen</Button>
        </DrawerClose>
        <Button variant="default" onClick={handleSubmit}>
          Übernehmen
        </Button>
      </div>
    </>
  );
};

export default CopyActivityEntriesDrawer;
