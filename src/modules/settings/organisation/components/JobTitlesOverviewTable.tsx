'use client';

// import { useParams, usePathname } from 'next/navigation';

import { GenericTable } from '@/components';
import { useAppData } from '@/hooks';
import { useGenericTableContext } from '@/hooks/useGenericTableContext';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { useAddNewTableEntry } from '../../hooks/useAddNewTableEntry';

export default function JobTitlesOverviewTable() {
  // const pathname = usePathname();
  // const slug = useParams();
  const { jobTitlesTable } = useGenericTableContext();
  const { organisationData: organization } = useAppData();

  const addNewTableEntry = useAddNewTableEntry();

  const form = useAppForm({
    onSubmit: () => {
      addNewTableEntry({ key: 'jobTitleId' });
    },
  });

  if (!organization) return null;

  return (
    <>
      <BaseForm
        className="mb-8 w-2/3"
        title="Stellenbezeichnungen"
        description="Hier können Sie Stellenbezeichnungen verwalten. Stellenbezeichnungen sind die verschiedenen Rollen, die Mitarbeiter in Ihrer Organisation einnehmen können."
        onSubmit={() => form.handleSubmit()}
      >
        <form.AppForm>
          <form.SubscribeButton
            variant="default"
            label="Stellenbezeichnung hinzufügen"
          />
        </form.AppForm>
      </BaseForm>
      <GenericTable
        table={jobTitlesTable}
        // onRowClick={(row) => {
        //   if (handleRowClick) {
        //     handleRowClick({
        //       row,
        //       slug,
        //       key: 'jobTitleId',
        //       pathname,
        //     });
        //   }
        // }}
      />
    </>
  );
}
