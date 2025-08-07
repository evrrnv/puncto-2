'use client';

import { Chip } from '@/components';
import { useAppData } from '@/hooks';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { organisationJobTitleTypeSchema } from '../schemas/organisation-schema';

export default function JobTitleEditForm() {
  const { jobTitlesData, setJobTitlesData } = useAppData();
  const jobTitle = jobTitlesData[0];

  const form = useAppForm({
    defaultValues: {
      label: jobTitle?.label || '',
      isActive: jobTitle?.isActive ?? true,
    },
    onSubmit: async ({ value }) => {
      try {
        const key = value?.label?.toLowerCase().replace(/\s+/g, '_') || 'male';

        const updatedJobTitle = jobTitlesData.map((item) =>
          item.id === jobTitle?.id
            ? {
                ...item,
                label: value?.label || '',
                key,
                isActive: value?.isActive ?? true,
              }
            : item,
        );

        await setJobTitlesData(updatedJobTitle);
      } catch {
        return 'Failed to update job title settings';
      }
    },
  });

  if (!jobTitle) return null;

  return (
    <BaseForm
      title="Stellenbezeichnung"
      description=""
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4">
        <form.AppField
          name="label"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationJobTitleTypeSchema.label.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Bezeichnung" type="text" />}
        </form.AppField>
        <div className="pb-6 flex items-center space-x-2">
          <form.AppField name="isActive">
            {(field) => (
              <>
                <field.SwitchField label="Status des Geschlechts" />
                <Chip
                  variant={field.state.value ? 'success' : 'error'}
                  onClick={() => field.handleChange(!field.state.value)}
                  className="cursor-pointer"
                >
                  {field.state.value ? 'Aktiv' : 'Inaktiv'}
                </Chip>
              </>
            )}
          </form.AppField>
        </div>
      </div>

      <form.AppForm>
        <form.SubscribeButton variant="default" label="Speichern" />
      </form.AppForm>
    </BaseForm>
  );
}
