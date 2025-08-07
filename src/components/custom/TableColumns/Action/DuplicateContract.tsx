import { FC } from 'react';

import { Button, DrawerClose, DrawerTitle, Text } from '@/components';
import { useDrawer } from '@/hooks/useDrawer';

type DuplicateEntryProps = {
  contractId: string;
  onDuplication?: (contractId: string) => void;
};

const DuplicateContract: FC<DuplicateEntryProps> = ({
  contractId,
  onDuplication,
}) => {
  const { closeAllDrawers } = useDrawer();

  // setExpanded((prev) => ({ ...prev, [rowId]: false }));

  const handleSubmit = () => {
    if (!contractId) {
      console.error('Contract Id is missing!');
      return;
    }
    if (onDuplication) {
      onDuplication(contractId);
    }
    closeAllDrawers();
  };

  return (
    <>
      <div className="p-4">
        <DrawerTitle className="mb-4">Vertrag duplizieren</DrawerTitle>
        <Text size="sm" variant="subtle" className="mb-4">
          Möchten Sie diesen Vertrag duplizieren? Alle Daten aus diesem Vertrag
          werden übernommen und als neuer Vertrag gespeichert.
        </Text>
      </div>
      <div className="px-4 pb-4 flex gap-2">
        <DrawerClose asChild>
          <Button variant="outline">Abbrechen</Button>
        </DrawerClose>
        <Button variant="default" onClick={handleSubmit}>
          Duplizieren
        </Button>
      </div>
    </>
  );
};

export default DuplicateContract;
