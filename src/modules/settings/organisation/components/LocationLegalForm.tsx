'use client';

import { useAppData } from '@/hooks';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getOrganisationLegalConfig } from '../config/organization-config';
import { organisationLegalInformationSchema } from '../schemas/organisation-schema';

export default function LocationLegalForm() {
  const { organisationBranchData, setOrganisationBranchData } = useAppData();
  const branch = organisationBranchData[0];


  const config = getOrganisationLegalConfig(branch);


  const form = useAppForm({
    ...config,
    onSubmit: async ({ value }) => {
      try {
        await setOrganisationBranchData([
          {
            ...branch,
            legal: {
              ...branch.legal,
              isHeadquarters: value?.isHeadquarters || false,
              legalName: value?.legalName || '',
              legalForm: value?.legalForm || '',
              registrationNumber: value?.registrationNumber || '',
              vatId: value?.vatId || '',
            },
          },
        ]);
      } catch {
        return 'Failed to update branch address settings';
      }
    },
  });

  if (!branch) return null;

  return (
    <BaseForm
      title="Rechtliches"
      description="Hier können Sie die rechtlichen Angaben zu Ihrem Standort angeben."
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4 w-2/3">
        <form.AppField name="isHeadquarters">
          {(field) => (
            <field.CheckboxField label="Diesen Standort als Firmensitz festlegen" />
          )}
        </form.AppField>

        <form.AppField
          name="managingDirectorFirstName"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationLegalInformationSchema.managingDirectorFirstName.safeParse(
                  value,
                );
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.TextField label="Vorname des Geschäftsführers" type="text" />
          )}
        </form.AppField>

        <form.AppField
          name="managingDirectorLastName"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationLegalInformationSchema.managingDirectorLastName.safeParse(
                  value,
                );
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.TextField
              label="Nachname des Geschäftsführers"
              type="text"
            />
          )}
        </form.AppField>

        <form.AppField
          name="legalName"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationLegalInformationSchema.legalName.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Rechtlicher Name" type="text" />}
        </form.AppField>

        <form.AppField
          name="legalForm"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationLegalInformationSchema.legalForm.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Rechtsform" type="text" />}
        </form.AppField>

        <form.AppField
          name="registrationNumber"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationLegalInformationSchema.registrationNumber.safeParse(
                  value,
                );
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.TextField label="Handelsregisternummer" type="text" />
          )}
        </form.AppField>

        <form.AppField
          name="vatId"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationLegalInformationSchema.vatId.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.TextField
              label="Umsatzsteuer-Identifikationsnummer"
              type="text"
            />
          )}
        </form.AppField>
      </div>
      <form.AppForm>
        <form.SubscribeButton variant="default" label="Speichern" />
      </form.AppForm>
    </BaseForm>
  );
}
