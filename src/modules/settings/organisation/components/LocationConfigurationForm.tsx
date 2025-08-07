'use client';

import { Button, GenericTable } from '@/components';
import { useGenericTableContext } from '@/hooks/useGenericTableContext';

import { BaseSection } from '../../components/BaseSection';

export default function LocationConfigurationForm() {
  const { activityTypesTable, taskTable } = useGenericTableContext();

  return (
    <div className="mb-8">
      <BaseSection
        className="mb-8 w-2/3"
        title="Arbeitszeitkategorien"
        description="Auf der Standortebene können Sie die Arbeitszeitkategorien verwalten, die für diesen Standort gelten. Zunächst werden die globalen Arbeitszeitkategorien angezeigt, die auf der Organisationsebene festgelegt wurden, einschließlich der entsprechenden Einstellungen. Diese Kategorien sind für alle Standorte sichtbar und standardmäßig anwendbar. Zusätzlich haben Sie die Möglichkeit, individuelle Arbeitszeitkategorien für diesen Standort zu definieren. Diese Kategorien gelten nur für den jeweiligen Standort und überschreiben gegebenenfalls die globalen Einstellungen. So können Sie lokale Besonderheiten berücksichtigen und spezifische Anforderungen an die Arbeitszeitkategorisierung festlegen."
      >
        <Button
          variant="default"
          onClick={() => {
            // console.log('Add time category action');
          }}
        >
          Arbeitszeitkategorie hinzufügen
        </Button>
      </BaseSection>
      <GenericTable table={activityTypesTable} />

      <BaseSection
        className="mt-16 mb-8 w-2/3"
        title="Aufgaben"
        description="Auf der Standortebene können Sie Aufgaben verwalten, die den Mitarbeitenden an diesem Standort zugewiesen werden. Die global definierten Aufgaben, die auf der Organisationsebene festgelegt wurden, sind standardmäßig sichtbar und anwendbar. Diese Aufgaben gelten für die gesamte Organisation und sind in allen Standorten verfügbar. Darüber hinaus können für den jeweiligen Standort individuelle Aufgaben erstellt werden. Diese Aufgaben sind nur für den Standort sichtbar und werden nur für Mitarbeitende dieses Standorts verwendet. Auf diese Weise können Sie spezifische Aufgaben und Projekte definieren, die den lokalen Anforderungen und Tätigkeiten entsprechen."
      >
        <Button
          variant="default"
          onClick={() => {
            // console.log('Add task action');
          }}
        >
          Aufgabe hinzufügen
        </Button>
      </BaseSection>
      <GenericTable table={taskTable} />
    </div>
  );
}
