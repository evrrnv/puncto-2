'use client';

import { Button, GenericTable } from '@/components';
import { useGenericTableContext } from '@/hooks/useGenericTableContext';

import { BaseSection } from '../../components/BaseSection';
import { useAddNewTableEntry } from '../../hooks/useAddNewTableEntry';

export default function LocationsOverviewTable() {
  const { organizationLocationsTable } = useGenericTableContext();

  const addNewTableEntry = useAddNewTableEntry();

  return (
    <>
      <BaseSection
        className="mb-8 w-2/3"
        title="Standorte"
        description="Jede Organisation sollte mindestens einen Standort – den Firmensitz – haben. Es können jedoch auch zusätzliche Standorte erstellt werden. Jedem Standort können Mitarbeitende zugewiesen und individuelle Konfigurationen (z. B. Projekte, Aufgaben, Arbeitszeitkategorien usw.) hinterlegt werden."
      >
        <Button
          variant="default"
          onClick={() => {
            addNewTableEntry({ key: 'locationId' });
          }}
        >
          Standort hinzufügen
        </Button>
      </BaseSection>
      <GenericTable table={organizationLocationsTable} />
    </>
  );
}
