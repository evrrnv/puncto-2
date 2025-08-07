'use client';

import { useAppData } from '@/hooks';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getOrganisationContactConfig } from '../config/organization-config';
import { organisationContactInformationSchema } from '../schemas/organisation-schema';

export default function LocationContactForm() {
  const { organisationBranchData, setOrganisationBranchData } = useAppData();
  const branch = organisationBranchData[0];

  const config = getOrganisationContactConfig(branch);

  const form = useAppForm({
    ...config,
    onSubmit: async ({ value }) => {
      try {
        await setOrganisationBranchData([
          {
            ...branch,
            contact: {
              ...branch.contact,
              phone: value?.phone || '',
              email: value?.email || '',
              website: value?.website || '',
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
      title="Kontaktinformationen"
      description="Hier können Sie die Kontaktinformationen Ihres Standortes hinterlegen."
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4 w-2/3">
        <form.AppField
          name="contactPersonFirstName"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationContactInformationSchema.contactPersonFirstName.safeParse(
                  value,
                );
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.TextField label="Vorname des Ansprechpartners" type="text" />
          )}
        </form.AppField>

        <form.AppField
          name="contactPersonLastName"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationContactInformationSchema.contactPersonLastName.safeParse(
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
              label="Nachname des Ansprechpartners"
              type="text"
            />
          )}
        </form.AppField>

        <form.AppField
          name="phone"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationContactInformationSchema.phone.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Telefonnummer" type="text" />}
        </form.AppField>

        <form.AppField
          name="email"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationContactInformationSchema.email.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="E-Mail" type="text" />}
        </form.AppField>

        <form.AppField
          name="website"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationContactInformationSchema.website.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Webseite" type="text" />}
        </form.AppField>
      </div>
      <form.AppForm>
        <form.SubscribeButton variant="default" label="Speichern" />
      </form.AppForm>
    </BaseForm>
  );
}
