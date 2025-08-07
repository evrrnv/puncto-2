'use client';

import { forwardRef, useImperativeHandle } from 'react';

import { useAppData } from '@/hooks';
import { RADIO_BUTTON_OPTIONS } from '@/utils/constants';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getOrganisationTimetrackingConfig } from '../config/organization-config';

interface TimetrackingGeneralSettingsFormProps {
  showSaveButton?: boolean;
}

export interface TimetrackingGeneralSettingsFormHandle {
  submit: () => Promise<void>;
}

const TimetrackingGeneralSettingsForm = forwardRef<
  TimetrackingGeneralSettingsFormHandle,
  TimetrackingGeneralSettingsFormProps
>(({ showSaveButton = true }, ref) => {
  const { isAdmin, organisationData, updateOrganisationData } = useAppData();

  const organization = organisationData;

  const config = getOrganisationTimetrackingConfig(organization);

  const form = useAppForm({
    ...config,
    onSubmit: async ({ value }) => {
      try {
        await updateOrganisationData({
          timetrackingConfig: {
            automaticWorkingTimeApproval:
              value?.automaticWorkingTimeApproval || false,
            showDayCommentField: value.showDayCommentField ?? true,
          },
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

  const automaticWorkingTimeApprovalRadioButtonOptions = [
    { value: 'true', label: 'Automatisch zum Tagesende' },
    { value: 'false', label: 'Manuell durch Admin' },
  ];

  return (
    <BaseForm
      title="Zeiterfassung konfigurieren"
      description={
        'Hier können Sie die grundlegenden Informationen zu der Organisation bearbeiten. Der Name dient zur eindeutigen Identifizierung, und die Beschreibung kann zusätzliche Details enthalten.'
      }
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4 w-2/3">
        <form.AppField name="automaticWorkingTimeApproval">
          {(field) => (
            <field.RadioButtonField
              name="automaticWorkingTimeApproval"
              label="Freigabe der erfassten Arbeitszeiten"
              description=""
              value={field.state.value}
              onChange={(value) =>
                field.handleChange(
                  (value === 'true') as Parameters<
                    typeof field.handleChange
                  >[0],
                )
              }
              options={automaticWorkingTimeApprovalRadioButtonOptions}
            />
          )}
        </form.AppField>

        <form.AppField name="showDayCommentField">
          {(field) => (
            <field.RadioButtonField
              name="showDayCommentField"
              label="Textfeld zum Kommentieren des Tages anzeigen"
              description=""
              value={field.state.value}
              onChange={(value) =>
                field.handleChange(
                  (value === 'true') as Parameters<
                    typeof field.handleChange
                  >[0],
                )
              }
              options={RADIO_BUTTON_OPTIONS}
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

TimetrackingGeneralSettingsForm.displayName = 'TimetrackingGeneralSettingsForm';
export default TimetrackingGeneralSettingsForm;
