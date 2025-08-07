'use client';

import { forwardRef, useImperativeHandle } from 'react';

import industries from '@/data/industries.json';
import { useAppData } from '@/hooks';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getOrganisationGeneralInformationConfig } from '../config/organization-config';
import { organisationGeneralInformationSchema } from '../schemas/organisation-schema';

interface OrganisationGeneralInformationFormProps {
  showSaveButton?: boolean;
}

export interface OrganisationGeneralInformationFormHandle {
  submit: () => Promise<void>;
}

const OrganisationGeneralInformationForm = forwardRef<
  OrganisationGeneralInformationFormHandle,
  OrganisationGeneralInformationFormProps
>(({ showSaveButton = true }, ref) => {
  const { isAdmin, organisationData, updateOrganisationData } = useAppData();

  const organization = organisationData;

  const config = getOrganisationGeneralInformationConfig(organization);

  const form = useAppForm({
    ...config,
    onSubmit: async ({ value }) => {
      try {
        await updateOrganisationData({
          name: value?.name || '',
          description: value?.description || '',
          industry: value?.industry || '',
        });
      } catch {
        return 'Failed to update organization settings';
      }
    },
  });

  // Expose a `submit()` that throws on any validation or submit error
  useImperativeHandle(ref, () => ({
    async submit() {
      // ✅ Validate all fields, even if untouched
      const errors = await form.validate('submit');
      if (Object.keys(errors).length > 0) {
        console.warn('Validation failed:', errors);
        throw new Error('Please fill out all required fields.');
      }

      // ✅ Proceed with form submission
      const maybeErr = await form.handleSubmit();
      if (typeof maybeErr === 'string') {
        throw new Error(maybeErr);
      }
    },
  }));

  if (!organization) return null;

  return (
    <BaseForm
      title="Allgemeine Informationen"
      description={
        'Hier können Sie die grundlegenden Informationen zu der Organisation bearbeiten. Der Name dient zur eindeutigen Identifizierung, und die Beschreibung kann zusätzliche Details enthalten.'
      }
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4 w-2/3">
        <form.AppField
          name="name"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationGeneralInformationSchema.name.safeParse(value);
              return result.success
                ? undefined
                : result.error.errors[0].message;
            },
            onSubmit: ({ value }) => {
              const result =
                organisationGeneralInformationSchema.name.safeParse(value);
              return result.success
                ? undefined
                : result.error.errors[0].message;
            },
          }}
        >
          {(field) => (
            <field.TextField label="Name" type="text" readOnly={!isAdmin} />
          )}
        </form.AppField>

        <form.AppField
          name="description"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationGeneralInformationSchema.description.safeParse(
                  value,
                );
              return result.success
                ? undefined
                : result.error.errors[0].message;
            },
            onSubmit: ({ value }) => {
              const result =
                organisationGeneralInformationSchema.description.safeParse(
                  value,
                );
              return result.success
                ? undefined
                : result.error.errors[0].message;
            },
          }}
        >
          {(field) => (
            <field.TextField
              label="Beschreibung (optional)"
              type="text"
              readOnly={!isAdmin}
            />
          )}
        </form.AppField>

        <form.AppField
          name="industry"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationGeneralInformationSchema.industry.safeParse(value);

              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.SelectField
              label="Branche (optional)"
              readOnly={!isAdmin}
              className="mb-6"
              options={Object.entries(industries).map(([code, name]) => ({
                value: code,
                label: name,
              }))}
              placeholder="Wählen..."
            />
          )}
        </form.AppField>

        {isAdmin && showSaveButton && (
          <form.AppForm>
            <form.SubscribeButton variant="default" label="Speichern" />
          </form.AppForm>
        )}
      </div>
    </BaseForm>
  );
});

OrganisationGeneralInformationForm.displayName =
  'OrganisationGeneralInformationForm';
export default OrganisationGeneralInformationForm;
