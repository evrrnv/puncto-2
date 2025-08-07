'use client';

import { Chip } from '@/components';
import { useAppData } from '@/hooks';
import { RADIO_BUTTON_OPTIONS } from '@/utils/constants';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getDayCategoryConfig } from '../config/organization-config';
import { organisationDayTypeSchema } from '../schemas/organisation-schema';

const dayCategoryTypeOptions = [
  { value: 'Arbeitstag', label: 'Arbeitstag' },
  { value: 'Wochenende', label: 'Wochenende' },
  { value: 'Halber_arbeitstag', label: 'Halber Arbeitstag' },
  { value: 'Urlaub', label: 'Urlaub' },
  { value: 'Krankschreibung', label: 'Krankschreibung' },
];

export default function DayCategoriesEditForm() {
  const { dayTypeOptions, setDayTypeOptions } = useAppData();
  const dayType = dayTypeOptions[0].dayTypeOptions[0];

  const config = getDayCategoryConfig(dayType);

  const form = useAppForm({
    ...config,
    onSubmit: async ({ value }) => {
      try {
        const updatedDayTypeOptions = dayTypeOptions.map((group) => ({
          ...group,
          dayTypeOptions: group.dayTypeOptions.map((option) =>
            option.id === dayType.id
              ? {
                  ...option,
                  label: value?.label || '',
                  billable: value?.billable || false,
                  isActive: value?.isActive || false,
                }
              : option,
          ),
        }));

        await setDayTypeOptions(updatedDayTypeOptions);
      } catch {
        return 'Failed to update location settings';
      }
    },
  });

  if (!dayType) return null;

  return (
    <BaseForm
      title="Tageskategorien"
      description=""
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4 w-2/3">
        <form.AppField
          name="label"
          validators={{
            onChange: ({ value }) => {
              const result = organisationDayTypeSchema.label.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.SelectField
              label="Typ"
              options={dayCategoryTypeOptions}
              placeholder="Typ auswählen"
            />
          )}
        </form.AppField>

        <form.AppField name="billable">
          {(field) => (
            <field.RadioButtonField
              name="billable"
              label="Vergütung"
              description=""
              value={field.state.value}
              onChange={(value) => field.handleChange(value === 'true')}
              options={RADIO_BUTTON_OPTIONS}
            />
          )}
        </form.AppField>
        <div className="pb-6 flex items-center space-x-2">
          <form.AppField name="isActive">
            {(field) => (
              <>
                <field.SwitchField label="Status der Tageskategorie" />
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
