'use client';

import { forwardRef, useImperativeHandle, useEffect } from 'react';

import { useAppData } from '@/hooks';
import { WorkingContractConditionsDataType } from '@/modules/timesheet/types';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getWorkingContractGeneralConfig } from '../config/working-contract-config';
import { workingContractGeneralSchema } from '../schemas/working-contract-schema';

interface ContractGeneralFormProps {
  showSaveButton?: boolean;
  isNewContract?: boolean;
  initialValues?: Record<string, unknown>;
  onFieldChange?: (hasErrors: boolean) => void;
  onValueChange?: (values: Record<string, unknown>) => void;
}

export interface ContractFormHandle {
  submit: () => Promise<void>;
  validate: () => Promise<unknown>;
  hasErrors: () => boolean;
}

const ContractGeneralInformationForm = forwardRef<
  ContractFormHandle,
  ContractGeneralFormProps
>(({ showSaveButton = true, isNewContract = false, initialValues, onFieldChange, onValueChange }, ref) => {
  const {
    updateWorkingContractConditionsData,
    isAdmin,
    selectedTableEntryData,
  } = useAppData();
  const contract = isNewContract ? undefined : selectedTableEntryData;

  const config = getWorkingContractGeneralConfig(
    contract as WorkingContractConditionsDataType,
  );

  const form = useAppForm({
    ...config,
    defaultValues: {
      ...config.defaultValues,
      ...initialValues,
    },
    onSubmit: async ({ value }) => {
      try {
        await updateWorkingContractConditionsData({
          id: contract?.id || '',
          updated: {
            name: value?.name || '',
            description: value?.description || '',
          },
        });
      } catch {
        return 'Failed to update contract settings';
      }
    },
  });

  useImperativeHandle(ref, () => ({
    async submit() {
      
      // 1) run all field validators
      const errors = await form.validate('submit');
      if (Object.keys(errors).length > 0) {
        console.warn('Validation failed:', errors);
        throw new Error('Please fill out all required fields.');
      }

      // 2) run onSubmit logic (API call, etc.)
      const maybeErr = await form.handleSubmit();
      if (typeof maybeErr === 'string') {
        throw new Error(maybeErr);
      }
    },
    async validate() {
      return await form.validate('submit');
    },
    hasErrors() {
      const fields = ['name'] as const;

      return fields.some((field) => {
        const meta = form.getFieldMeta(field);
        return meta?.errors?.length ?? 0 > 0;
      });
    },
  }));

  useEffect(() => {
    if (!onFieldChange && !onValueChange) return;

    const checkRequiredFields = (values: Record<string, unknown>) => {
      const requiredKeys = ['name'] as const;

      const hasIssues = requiredKeys.some((key) => {
        const value = values[key];
        const isEmpty =
          value === null ||
          value === undefined ||
          value === '' ||
          (typeof value === 'string' && value.trim() === '');

        const errors = form.getFieldMeta(key)?.errors ?? [];
        return isEmpty || errors.length > 0;
      });

      onFieldChange?.(hasIssues);
    };

    checkRequiredFields(form.store.state.values);

    const unsubscribe = form.store.subscribe(({ currentVal }) => {
      const { values } = currentVal;
      if (onValueChange) onValueChange(values);
      if (onFieldChange) checkRequiredFields(values);
    });

    return unsubscribe;
  }, [form, onFieldChange, onValueChange]);

  if (!contract && !isNewContract) return null;

  return (
    <BaseForm
      title="Allgemeine Informationen"
      description={
        isAdmin
          ? 'Hier können Sie die grundlegenden Informationen zu den Vertragskonditionen bearbeiten. Der Name dient zur eindeutigen Identifizierung, und die Beschreibung kann zusätzliche Details oder den Zweck der Konditionen enthalten.'
          : 'Diese Informationen wurden von Ihrem Admin festgelegt und dienen Ihnen ausschließlich zur Ansicht…'
      }
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4 w-2/3">
        <form.AppField
          name="name"
          validators={{
            onChange: ({ value }) => {
              const result =
                workingContractGeneralSchema.employmentName.safeParse(value);
              return result.success
                ? undefined
                : result.error.errors[0].message;
            },
            onSubmit: ({ value }) => {
              const result =
                workingContractGeneralSchema.employmentName.safeParse(value);
              return result.success
                ? undefined
                : result.error.errors[0].message;
            },
          }}
        >
          {(field) => (
            <field.TextField label="Name" type="text" readOnly={!isAdmin} required />
          )}
        </form.AppField>

        <form.AppField
          name="description"
          validators={{
            onChange: ({ value }) => {
              const result =
                workingContractGeneralSchema.employmentDescription.safeParse(
                  value,
                );
              return result.success
                ? undefined
                : result.error.errors[0].message;
            },
            onSubmit: ({ value }) => {
              const result =
                workingContractGeneralSchema.employmentDescription.safeParse(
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

        {isAdmin && showSaveButton && (
          <form.AppForm>
            <form.SubscribeButton variant="default" label="Speichern" />
          </form.AppForm>
        )}
      </div>
    </BaseForm>
  );
});

ContractGeneralInformationForm.displayName = 'ContractGeneralInformationForm';
export default ContractGeneralInformationForm;
