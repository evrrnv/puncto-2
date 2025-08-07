'use client';

import { Button, GenericTable } from '@/components';
import { useGenericTableContext } from '@/hooks/useGenericTableContext';

import { BaseSection } from '../../components/BaseSection';
import { useAddNewTableEntry } from '../../hooks/useAddNewTableEntry';

export default function WorkingTimeModelsOverviewTable() {
  const addNewTableEntry = useAddNewTableEntry();
  const { workingTimeModelTable } = useGenericTableContext();

  return (
    <>
      <BaseSection
        className="mb-8 w-2/3"
        title="Arbeitszeitmodelle"
        description="Hier können Sie Arbeitszeitmodelle für Ihre Organisation verwalten. Arbeitszeitmodelle definieren die Arbeitszeiten und -bedingungen für Mitarbeiter."
      >
        <Button
          variant="default"
          onClick={() => {
            addNewTableEntry({ key: 'workingTimeModelId' });
          }}
        >
          Arbeitszeitmodell hinzufügen
        </Button>
      </BaseSection>
      <GenericTable table={workingTimeModelTable} />
    </>
  );
}
