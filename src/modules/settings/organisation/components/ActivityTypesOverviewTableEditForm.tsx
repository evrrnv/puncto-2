'use client';

import { Chip } from '@/components';
import { useAppData } from '@/hooks';
import { RADIO_BUTTON_OPTIONS } from '@/utils/constants';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getActivityTypeConfig } from '../config/organization-config';
import { organisationActivityTypeSchema } from '../schemas/organisation-schema';

const activityTypeOptions = [
  { value: 'work', label: 'Arbeit' },
  { value: 'setup', label: 'Rüstzeit' },
  { value: 'ride', label: 'Fahrtzeit' },
  { value: 'waiting', label: 'Wartezeit' },
  { value: 'break', label: 'Pause' },
  { value: 'test', label: 'Test' },
];

export default function WorkingTimeCategoriesEditForm() {
  const { activityTypes, setActivityTypes } = useAppData();
  const activity = activityTypes[0].activityTypes[0];

  const config = getActivityTypeConfig(activity);

  const form = useAppForm({
    ...config,
    onSubmit: async ({ value }) => {
      try {
        const updatedActivityTypes = activityTypes.map((group) => ({
          ...group,
          activityTypes: group.activityTypes.map((currentActivity) =>
            currentActivity.id === activity.id
              ? {
                  ...currentActivity,
                  type: value?.type || 'work',
                  label: value?.label || '',
                  billable: value?.billable || false,
                  showActivityCommentTextarea: value?.comment || false,
                  showActivityTaskSelectField: value?.task || false,
                  isActive: value?.isActive || false,
                }
              : currentActivity,
          ),
        }));

        await setActivityTypes(updatedActivityTypes);
      } catch {
        return 'Failed to update location settings';
      }
    },
  });

  if (!activity) return null;

  return (
    <BaseForm
      title="Arbeitszeitkategorie"
      description=""
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4">
        <form.AppField
          name="label"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationActivityTypeSchema.label.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Bezeichnung" type="text" />}
        </form.AppField>

        <form.AppField
          name="type"
          // validators={{
          //   onChange: ({ value }) => {
          //     const result = activityTypeSchema.type.safeParse(value);
          //     if (!result.success) {
          //       return result.error.errors[0].message;
          //     }
          //   },
          // }}
        >
          {(field) => (
            <field.SelectField
              label="Typ"
              options={activityTypeOptions}
              placeholder="Typ auswählen"
            />
          )}
        </form.AppField>

        <form.AppField name="billable">
          {(field) => (
            <field.RadioButtonField
              name="billable"
              label="Vergütung"
              description="Wird diese Aktivität als Arbeitszeit vergütet?"
              value={field.state.value}
              onChange={(value) => field.handleChange(value === 'true')}
              options={RADIO_BUTTON_OPTIONS}
            />
          )}
        </form.AppField>

        <form.AppField name="comment">
          {(field) => (
            <field.RadioButtonField
              name="comment"
              label="Kommentarfeld"
              description="Soll ein Textfeld für zusätzliche Anmerkungen angezeigt werden?"
              value={field.state.value}
              onChange={(value) => field.handleChange(value === 'true')}
              options={RADIO_BUTTON_OPTIONS}
            />
          )}
        </form.AppField>

        <form.AppField name="task">
          {(field) => (
            <field.RadioButtonField
              name="task"
              label="Aufgabenauswahl"
              description="Soll ein Feld zur Auswahl spezifischer Aufgaben angezeigt werden?"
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
                <field.SwitchField label="Status der Arbeitszeitkategorie" />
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
