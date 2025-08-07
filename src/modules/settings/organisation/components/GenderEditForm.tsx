'use client';

import { Chip } from '@/components';
import { useAppData } from '@/hooks';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { organisationGenderTypeSchema } from '../schemas/organisation-schema';

export default function GenderEditForm() {
  const { genderData, setGenderData } = useAppData();
  const gender = genderData[0];

  const form = useAppForm({
    defaultValues: {
      label: gender?.label || '',
      isActive: gender?.isActive ?? true,
    },
    onSubmit: async ({ value }) => {
      try {
        const updatedGender = genderData.map((item) =>
          item.id === gender?.id
            ? {
                ...item,
                label: value?.label || '',
                isActive: value?.isActive ?? true,
              }
            : item,
        );

        await setGenderData(updatedGender);
      } catch {
        return 'Failed to update gender settings';
      }
    },
  });

  if (!gender) return null;

  return (
    <BaseForm
      title="Geschlechteroption"
      description=""
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4">
        <form.AppField
          name="label"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationGenderTypeSchema.label.safeParse(value);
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
