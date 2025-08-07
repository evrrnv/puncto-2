'use client';

import { forwardRef, useImperativeHandle } from 'react';

import { useParams } from 'next/navigation';

import { useAppData } from '@/hooks';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getOrganisationWorkingTimeModelConfig } from '../config/organization-config';
import { organisationWorkingTimeModelSchema } from '../schemas/organisation-schema';

interface WorkingTimeModelGeneralInformationFormProps {
  showSaveButton?: boolean;
}

export interface WorkingTimeModelGeneralInformationFormHandle {
  submit: () => Promise<void>;
}

const WorkingTimeModelGeneralInformationForm = forwardRef<
  WorkingTimeModelGeneralInformationFormHandle,
  WorkingTimeModelGeneralInformationFormProps
>(({ showSaveButton = true }, ref) => {
  const { isAdmin, workingTimeModelData, updateWorkingTimeModelData } =
    useAppData();

  const slug = useParams();

  const key = Object.keys(slug).find((key) => key === 'workingTimeModelId');
  const workingTimeModelId = key ? slug[key] : '';

  const workingTimeModel = workingTimeModelData.find(
    (model) => model.id === workingTimeModelId,
  );

  const config = workingTimeModel
    ? getOrganisationWorkingTimeModelConfig(workingTimeModel)
    : undefined;

  const form = useAppForm({
    ...config,
    onSubmit: async ({ value }) => {
      try {
        // await updateWorkingTimeModelData({
        //   id: workingTimeModel?.id || '',
        //   workingTimeModelName: value?.name || '',
        //   description: value?.description || '',
        //   workingTimeModelDays: value?.workingTimeModelDays || [],
        //   workingTimeModelIsActive: value?.workingTimeModelIsActive ?? true,
        // });
        await updateWorkingTimeModelData({
          ...workingTimeModel,
          workingTimeModelName: value?.workingTimeModelName || '',
          description: value?.description || '',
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

  if (!workingTimeModel) return null;

  return (
    <BaseForm
      title="Allgemeine Informationen"
      description={
        'Hier können Sie die grundlegenden Informationen zu dem Arbeitszeitmodell bearbeiten. Der Name dient zur eindeutigen Identifizierung, und die Beschreibung kann zusätzliche Details enthalten.'
      }
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4 w-2/3">
        <form.AppField
          name="workingTimeModelName"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationWorkingTimeModelSchema.name.safeParse(value);
              return result.success
                ? undefined
                : result.error.errors[0].message;
            },
            onSubmit: ({ value }) => {
              const result =
                organisationWorkingTimeModelSchema.name.safeParse(value);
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
                organisationWorkingTimeModelSchema.description.safeParse(value);
              return result.success
                ? undefined
                : result.error.errors[0].message;
            },
            onSubmit: ({ value }) => {
              const result =
                organisationWorkingTimeModelSchema.description.safeParse(value);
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

        {isAdmin && showSaveButton && (
          <form.AppForm>
            <form.SubscribeButton variant="default" label="Speichern" />
          </form.AppForm>
        )}
      </div>
    </BaseForm>
  );
});

WorkingTimeModelGeneralInformationForm.displayName =
  'WorkingTimeModelGeneralInformationForm';
export default WorkingTimeModelGeneralInformationForm;
