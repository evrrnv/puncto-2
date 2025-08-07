'use client';

import { GenericTable } from '@/components';
import { useGenericTableContext } from '@/hooks/useGenericTableContext';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { useAddNewTableEntry } from '../../hooks/useAddNewTableEntry';

export default function ContractTypesOverviewTable() {
  const { contractTypesTable } = useGenericTableContext();

  const addNewTableEntry = useAddNewTableEntry();

  const form = useAppForm({
    onSubmit: () => {
      addNewTableEntry({ key: 'contractTypeId' });
    },
  });

  if (!contractTypesTable) return null;

  return (
    <>
      <BaseForm
        className="mb-8 w-2/3"
        title="Vertragsarten"
        description="Hier können Sie die verschiedenen Vertragsarten verwalten und neue hinzufügen."
        onSubmit={() => form.handleSubmit()}
      >
        <form.AppForm>
          <form.SubscribeButton
            variant="default"
            label="Vertragsart hinzufügen"
          />
        </form.AppForm>
      </BaseForm>
      <GenericTable table={contractTypesTable} />
    </>
  );
}
