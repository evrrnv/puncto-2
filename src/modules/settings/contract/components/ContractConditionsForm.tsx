'use client';

import { forwardRef, useImperativeHandle, useEffect } from 'react';

import { useAppData } from '@/hooks';
import { WorkingContractConditionsDataType } from '@/modules/timesheet/types';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getWorkingContractConditionsConfig } from '../config/working-contract-config';
import { workingContractConditionsSchema } from '../schemas/working-contract-schema';

interface ContractConditionsFormProps {
  showSaveButton?: boolean;
  isNewContract?: boolean;
  initialValues?: Record<string, unknown>;
  onFieldChange?: (hasErrors: boolean) => void;
  onValueChange?: (values: Record<string, unknown>) => void;
}

export interface ContractConditionsFormHandle {
  submit: () => Promise<void>;
  validate: () => Promise<unknown>;
  hasErrors: () => boolean;
}

const ContractConditionsForm = forwardRef<
  ContractConditionsFormHandle,
  ContractConditionsFormProps
>(({ showSaveButton = true, isNewContract = false, initialValues, onFieldChange, onValueChange }, ref) => {
  const {
    updateWorkingContractConditionsData,
    isAdmin,
    contractTypesData,
    jobTitlesData,
    selectedTableEntryData,
  } = useAppData();
  const contract = isNewContract ? undefined : selectedTableEntryData;

  const config = getWorkingContractConditionsConfig(
    contract as WorkingContractConditionsDataType,
  );

  const transformedjobTitlesOptions = jobTitlesData.map((jobTitle) => ({
    label: jobTitle.label,
    value: jobTitle.id,
  }));

  const transformedContractTypesOptions = contractTypesData.map(
    (contractType) => ({
      label: contractType.label,
      value: contractType.id,
    }),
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
            contractTypeId: value?.contractTypeId || '',
            startDate: value?.startDate || undefined,
            endDate: value?.endDate || undefined,
            isTrialPeriod: Boolean(value?.isTrialPeriod),
            trialPeriodEndDate: value?.trialPeriodEndDate || undefined,
            jobTitleId: value?.jobTitleId || '',
            isStartDate: value?.isStartDate || false,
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
      if (Object.keys(errors).length) {
        throw new Error('Please fix the highlighted fields.');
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
      const fields = [
        'jobTitleId',
        'contractTypeId',
        'startDate',
      ] as const;

      return fields.some((field) => {
        const meta = form.getFieldMeta(field);
        return meta?.errors?.length ?? 0 > 0;
      });
    },
  }));

  useEffect(() => {
    if (!onFieldChange && !onValueChange) return;

    const checkRequiredFields = (values: Record<string, unknown>) => {
      const requiredKeys = [
        'jobTitleId',
        'contractTypeId',
        'startDate',
      ] as const;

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
      title="Vertragliche Informationen"
      description={
        isAdmin
          ? 'Hier können Sie die detaillierten Vertragsinformationen verwalten...'
          : 'Hier sehen Sie die vereinbarten Vertragskonditionen, die vom Admin festgelegt wurden...'
      }
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4 w-2/3">
        <form.AppField
          name="jobTitleId"
          validators={{
            onChange: ({ value }) => {
              const result =
                workingContractConditionsSchema.employmentPosition.safeParse(
                  value,
                );
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.SelectField
              label="Position"
              className="mb-6"
              options={transformedjobTitlesOptions}
              placeholder="Position auswählen"
              readOnly={!isAdmin}
              required
            />
          )}
        </form.AppField>

        <form.AppField
          name="contractTypeId"
          validators={{
            onChange: ({ value }) => {
              const result =
                workingContractConditionsSchema.employmentType.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.SelectField
              label="Vertragsart"
              className="mb-6"
              options={transformedContractTypesOptions}
              placeholder="Beschäftigungsart auswählen"
              readOnly={!isAdmin}
              required
            />
          )}
        </form.AppField>

        <form.AppField
          name="startDate"
          validators={{
            onChange: ({ value }) => {
              const result =
                workingContractConditionsSchema.employmentStartDate.safeParse(
                  value,
                );
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.DateForm
              label="Gültigkeitsbeginn"
              description="Geben Sie das Startdatum an, ab dem die Vertragskonditionen für den Mitarbeiter gelten."
              readOnly={!isAdmin}
              required
            />
          )}
        </form.AppField>

        <form.AppField name="isStartDate">
          {(field) => (
            <field.RadioButtonField
              name="isStartDate"
              label="Datum als neuen Vertragsbeginn festlegen"
              description="Aktivieren Sie diese Option, wenn das angegebene Startdatum für den Mitarbeiter als neuer Vertragsbeginn in der Historie hinterlegt werden soll."
              value={field.state.value}
              onChange={(value) => field.handleChange(value === 'true')}
              readOnly={!isAdmin}
              options={[
                { label: 'Ja', value: 'true' },
                { label: 'Nein', value: 'false' },
              ]}
            />
          )}
        </form.AppField>

        <form.AppField
          name="endDate"
          validators={{
            onChange: ({ value, fieldApi }) => {
              const result =
                workingContractConditionsSchema.employmentEndDate.safeParse(
                  value,
                );
              if (!result.success) {
                return result.error.errors[0].message;
              }

              if (value) {
                const startDate = fieldApi.form.getFieldValue('startDate');
                if (startDate) {
                  if (value <= startDate) {
                    return 'End date must be later than start date';
                  }
                }
              }
            },
          }}
        >
          {(field) => (
            <field.DateForm
              label="Gültigkeitsende"
              description="Tragen Sie das Enddatum des Vertrags ein, sofern der Vertrag befristet ist. Bei unbefristeten Verträgen kann dieses Feld leer gelassen werden."
              readOnly={!isAdmin}
            />
          )}
        </form.AppField>

        <form.AppField name="isTrialPeriod">
          {(field) => (
            <field.RadioButtonField
              name="isTrialPeriod"
              label="Probezeit"
              description="Definieren Sie, ob der Vertrag eine Probezeit umfasst und, falls ja, legen Sie das Enddatum fest. Während der Probezeit können die vertraglichen Bedingungen flexibler angepasst werden."
              value={field.state.value}
              onChange={(value) => field.handleChange(value === 'true')}
              readOnly={!isAdmin}
              options={[
                { label: 'Ja', value: 'true' },
                { label: 'Nein', value: 'false' },
              ]}
            />
          )}
        </form.AppField>

        <form.AppField
          name="trialPeriodEndDate"
          validators={{
            onChange: ({ value }) => {
              const result =
                workingContractConditionsSchema.employmentTrialPeriodDate.safeParse(
                  value,
                );
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.DateForm
              label="Enddatum der Probezeit"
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

ContractConditionsForm.displayName = 'ContractConditionsForm';
export default ContractConditionsForm;
