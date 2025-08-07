'use client';

import { GenericTable } from '@/components';
import { useGenericTableContext } from '@/hooks/useGenericTableContext';

import { BaseForm } from '../../components/BaseForm';

export default function WorkingTimeModelEmployeesOverviewTable() {
  const { employeeWorkingTimeModelTable } = useGenericTableContext();

  return (
    <BaseForm
      title="Allgemeine Informationen"
      description={
        'Hier sehen Sie eine Übersicht der Mitarbeiter, die diesem Arbeitszeitmodell zugeordnet sind. Sie können einen Mitarbeiter entfernen, indem Sie in den Mitarbeitereinstellungen unter Verträge das Arbeitszeitmodell des entsprechenden Vertrags ändern. Wenn Sie Mitarbeiter zu diesem Arbeitszeitmodell hinzufügen möchten, müssen Sie neue Arbeitsbedingungen für die betreffenden Mitarbeiter definieren und diesem neuen Vertrag das gewünschte Arbeitszeitmodell zuweisen.'
      }
    >
      <GenericTable table={employeeWorkingTimeModelTable} />
    </BaseForm>
  );
}
