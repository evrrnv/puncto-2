'use client';

import { Button, GenericTable } from '@/components';
import { useGenericTableContext } from '@/hooks/useGenericTableContext';

import { BaseSection } from '../../components/BaseSection';
import { useAddNewTableEntry } from '../../hooks/useAddNewTableEntry';

export default function ContractsOverviewTable() {
  const { contractTable } = useGenericTableContext();
  const addNewTableEntry = useAddNewTableEntry();

  const handleClick = () => {
    addNewTableEntry({ key: 'contractId' });
  };

  return (
    <div className="mb-8">
      <BaseSection
        className="mb-8 w-2/3"
        title="Vertragskonditionen"
        description="Hier verwalten Sie die vertraglichen Informationen Ihrer Mitarbeiter. Die Liste enthält bestehende Vertragsinformationen sowie deren Versionen. Jeder Mitarbeiter kann zu einem bestimmten Zeitpunkt nur einer Version seiner Vertragsbedingungen zugeordnet sein.
Folgende Aktionen stehen Ihnen zur Verfügung:
Pausieren: Unterbrechen Sie die Gültigkeit einer Version, ohne sie zu löschen.
Duplizieren: Erstellen Sie eine neue Version basierend auf einer bestehenden, um Anpassungen vorzunehmen, ohne die Originalversion zu verändern.
Bearbeiten: Aktualisieren Sie bestehende Vertragsinformationen.
Löschen: Entfernen Sie eine Version dauerhaft.
Bei jeder Aktualisierung eines Vertrags wird ein neuer Eintrag in der Zeitleiste erstellt, sodass alle Änderungen nachvollziehbar bleiben."
      >
        <Button variant="default" onClick={handleClick}>
          Neue Vertragskonditionen festlegen
        </Button>
      </BaseSection>
      <GenericTable table={contractTable} />
    </div>
  );
}
