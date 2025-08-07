'use client';

import { Button, GenericTable } from '@/components';
import { useGenericTableContext } from '@/hooks/useGenericTableContext';

import { BaseSection } from '../../components/BaseSection';
import { useAddNewTableEntry } from '../../hooks/useAddNewTableEntry';

export default function EmployeesOverviewTable() {
  const { userTable } = useGenericTableContext();

  const addNewTableEntry = useAddNewTableEntry();

  return (
    <>
      <BaseSection
        className="mb-8"
        title="Mitarbeiterverwaltung"
        description="Die Mitarbeitenden Ihrer Organisation können den individuellen Standorten zugewiesen werden..."
      >
        <Button
          variant="default"
          onClick={() => {
            addNewTableEntry({ key: 'employeeId' });
          }}
        >
          Mitarbeiter hinzufügen
        </Button>
      </BaseSection>
      <GenericTable table={userTable} />
    </>
  );
}
