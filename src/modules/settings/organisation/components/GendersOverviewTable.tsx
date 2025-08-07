'use client';

import { GenericTable } from '@/components';
import { useAppData } from '@/hooks';
import { useGenericTableContext } from '@/hooks/useGenericTableContext';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { useAddNewTableEntry } from '../../hooks/useAddNewTableEntry';

export default function GendersOverviewTable() {
  const { genderTable } = useGenericTableContext();

  const { organisationData: organization } = useAppData();

  const addNewTableEntry = useAddNewTableEntry();

  const form = useAppForm({
    onSubmit: () => {
      addNewTableEntry({ key: 'genderId' });
    },
  });

  if (!organization) return null;

  return (
    <>
      <BaseForm
        className="mb-8 w-2/3"
        title="Geschlechteroptionen"
        description="Alle Ihre Mitarbeitenden sind standardmäßig dem Hauptsitz Ihrer Organisation zugeordnet. Die Mitarbeitenden können zusätzlich den individuellen Standorten zugewiesen werden. Hier können Sie diese Standortzuordnung verwalten und ggf. eine bestehende Zuordnung aufheben. Dies erleichtert die Organisation und Verwaltung standortbezogener Teams."
        onSubmit={() => form.handleSubmit()}
      >
        <form.AppForm>
          <form.SubscribeButton
            variant="default"
            label="Geschlechteroption hinzufügen"
          />
        </form.AppForm>
      </BaseForm>
      <GenericTable table={genderTable} />
    </>
  );
}
