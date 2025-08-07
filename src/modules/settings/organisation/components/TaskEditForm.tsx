'use client';

import { nanoid } from 'nanoid';

import { useAppData } from '@/hooks';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getTaskConfig } from '../config/organization-config';
import { organisationTaskTypeSchema } from '../schemas/organisation-schema';

export default function TaskEditForm() {
  const { taskData, setTaskData } = useAppData();
  const address = taskData[0];

  const config = getTaskConfig(address);

  const form = useAppForm({
    ...config,
    onSubmit: async ({ value }) => {
      try {
        await setTaskData([
          {
            id: nanoid(),
            assignment: value?.assignment || '',
            validity: value?.validity || '',
            isActive: value?.isActive || false,
          },
        ]);
      } catch {
        return 'Failed to update task settings';
      }
    },
  });

  if (!address) return null;

  return (
    <BaseForm
      title="Aufgaben"
      description=""
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4 w-2/3">
        <form.AppField
          name="assignment"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationTaskTypeSchema.assignment.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Name" type="text" />}
        </form.AppField>

        <form.AppField
          name="validity"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationTaskTypeSchema.validity.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Standort" type="text" />}
        </form.AppField>

        <form.AppField name="isActive">
          {(field) => (
            <div className="mb-2 flex items-center space-x-2">
              <field.SwitchField label="Status des Mitarbeiters" />
              <field.Label
                htmlFor={`switch-${field.name}`}
                className={`inline-block rounded-md px-3 py-1 text-xs font-medium ${
                  field.state.value
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {field.state.value ? 'Aktiv' : 'Inaktiv'}
              </field.Label>
            </div>
          )}
        </form.AppField>
      </div>

      <form.AppForm>
        <form.SubscribeButton variant="default" label="Speichern" />
      </form.AppForm>
    </BaseForm>
  );
}
