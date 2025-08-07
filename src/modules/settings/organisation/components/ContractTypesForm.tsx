'use client';

import { Chip } from '@/components';
import { useAppData } from '@/hooks';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { organisationContractTypeSchema } from '../schemas/organisation-schema';

export default function ContractTypesEditForm() {
  const { contractTypesData, setContractTypesData } = useAppData();
  const contractType = contractTypesData[0];

  const form = useAppForm({
    defaultValues: {
      label: contractType?.label || '',
      isActive: contractType?.isActive ?? true,
    },
    onSubmit: async ({ value }) => {
      try {
        const key = value?.label?.toLowerCase().replace(/\s+/g, '_') || 'male';

        const updatedContractType = contractTypesData.map((item) =>
          item.id === contractType?.id
            ? {
                ...item,
                label: value?.label || '',
                key,
                isActive: value?.isActive ?? true,
              }
            : item,
        );

        await setContractTypesData(updatedContractType);
      } catch {
        return 'Failed to update job title settings';
      }
    },
  });

  if (!contractType) return null;

  return (
    <BaseForm
      title="Vertragsart"
      description=""
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4">
        <form.AppField
          name="label"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationContractTypeSchema.label.safeParse(value);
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
                <field.SwitchField label="Status der Vertragsart" />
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
