'use client';

import { Button, GenericTable } from '@/components';
import { useAppData } from '@/hooks';
import { useGenericTableContext } from '@/hooks/useGenericTableContext';

import { BaseSection } from '../../components/BaseSection';
import { useAddNewTableEntry } from '../../hooks/useAddNewTableEntry';

export default function ActivityTypesOverviewTable() {
  const { activityTypesTable } = useGenericTableContext();

  const { organisationData: organization } = useAppData();

  const addNewTableEntry = useAddNewTableEntry();

  if (!organization) return null;

  return (
    <div className="mb-8">
      <BaseSection
        className="mb-8 w-2/3"
        title="Arbeitszeitkategorien"
        description="Arbeitszeitkategorien dienen der Klassifizierung der verschiedenen Arten von Arbeitszeiten, die Mitarbeitende während ihrer Arbeitszeit leisten. Sie können Tätigkeiten wie 'Arbeitszeit', 'Fahrzeit', 'Rastzeit', 'Wartezeit' und viele weitere Kategorien festlegen. Auch Pausen können hier definiert werden. Beim Erstellen einer Arbeitszeitkategorie wird festgelegt, ob sie bezahlt (also anrechenbar auf die Arbeitszeit) oder unbezahlt ist.
Hier können Sie Arbeitszeitkategorien definieren, die für Ihre gesamte Organisation gelten. Auf der Standortebene können diese Kategorien bei Bedarf individuell ergänzt oder deaktiviert werden, um lokale Besonderheiten zu berücksichtigen."
      >
        <Button
          variant="default"
          onClick={() => {
            addNewTableEntry({ key: 'activityTypeId' });
          }}
        >
          Arbeitszeitkategorie hinzufügen
        </Button>
      </BaseSection>
      <GenericTable table={activityTypesTable} />
    </div>
  );
}
