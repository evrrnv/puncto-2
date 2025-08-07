'use client';

import { useState } from 'react';

import { Button, Checkbox, GenericTable, Label } from '@/components';
import { useAppData } from '@/hooks';
import { useGenericTableContext } from '@/hooks/useGenericTableContext';

import { BaseSection } from '../../components/BaseSection';
import { useAddNewTableEntry } from '../../hooks/useAddNewTableEntry';

export default function TaskOverviewTable() {
  const { taskTable } = useGenericTableContext();

  const [isTaskDocumentable, setIsTaskDocumentable] = useState(false);

  const addNewTableEntry = useAddNewTableEntry();

  const { organisationData: organization } = useAppData();

  if (!organization) return null;

  return (
    <div className="mb-8">
      <BaseSection
        className="mb-8 w-2/3"
        title="Aufgaben"
        description="Aufgaben sind konkrete Tätigkeiten oder Projekte, an denen Mitarbeitende während ihrer Arbeitszeit arbeiten. Sie ermöglichen eine präzise Dokumentation von Arbeitszeiten, die auf spezifische Aufgaben oder Projekte entfallen. Jede Aufgabe kann einer Arbeitszeitkategorie zugeordnet werden, um sicherzustellen, dass alle relevanten Zeiten korrekt erfasst und zugeordnet werden.
Hier können Sie Aufgaben definieren, die Mitarbeitende während ihrer Arbeitszeit ausführen können. Diese Aufgaben können je nach Bedarf mit den entsprechenden Arbeitszeitkategorien kombiniert werden."
      >
        <div className="mb-6">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="isTaskDocumentable"
              checked={isTaskDocumentable}
              onCheckedChange={(checked) =>
                setIsTaskDocumentable(checked === true)
              }
            />
            <Label htmlFor="isTaskDocumentable">Aufgaben dokumentieren</Label>
          </div>
          <p className="text-gray-400 mb-2 ml-6 font-normal">
            Wird diese Option aktiviert, erscheint auf dem Stundenzettel ein
            zusätzliches Eingabefeld zur Dokumentation der Tätigkeit.
          </p>
        </div>

        <Button
          variant="default"
          onClick={() => {
            addNewTableEntry({ key: 'taskId' });
          }}
        >
          Aufgabe hinzufügen
        </Button>
      </BaseSection>
      <GenericTable table={taskTable} />
    </div>
  );
}
