import { FC } from 'react';

import { Button, DrawerClose, DrawerTitle, Text } from '@/components';
import { useDrawer } from '@/hooks/useDrawer';

type DeleteContractProps = {
  rowId: string;
  onDelete: (rowId: string) => void;
};

const DeleteContract: FC<DeleteContractProps> = ({ rowId, onDelete }) => {
  const { closeAllDrawers } = useDrawer();

  const handleSubmit = () => {
    if (!rowId) {
      console.error('Parent row ID is missing!');
      return;
    }
    onDelete(rowId);
    closeAllDrawers();
  };

  return (
    <>
      <div className="p-4">
        <DrawerTitle className="mb-4">Vertrag löschen</DrawerTitle>
        <Text size="sm" variant="subtle" className="mb-4">
          Diese Aktion kann nicht rückgängig gemacht werden.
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

export default DeleteContract;
