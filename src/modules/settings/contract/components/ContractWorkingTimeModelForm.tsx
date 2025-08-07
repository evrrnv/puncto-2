'use client';

import { forwardRef, useImperativeHandle, useEffect } from 'react';

import { useStore } from '@tanstack/react-form';

import { Button, Text } from '@/components';
import { useAppData } from '@/hooks';
import { useWorkingTimeModel } from '@/modules/timesheet/hooks/useWorkingTimeModel';
import {
  UserData,
  WorkingContractConditionsData,
} from '@/modules/timesheet/TimeSheetData';
import { WorkingContractConditionsDataType } from '@/modules/timesheet/types';
import { WorkingTimeModelTable } from '@/modules/workingTimeModel/components/WorkingTimeModelTable';
import { countEmployeesWithWorkingTimeModel } from '@/modules/workingTimeModel/utils/countEmployeesWithWorkingTimeModel';
import { validateField } from '@/utils/validators';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { useAddNewTableEntry } from '../../hooks/useAddNewTableEntry';
import { getWorkingContractWorkingTimeModelConfig } from '../config/working-contract-config';
import { workingContractWorkingTimeModelSchema } from '../schemas/working-contract-schema';

interface ContractWorkingTimeModelFormProps {
  showSaveButton?: boolean;
  isNewContract?: boolean;
  initialValues?: Record<string, unknown>;
  onFieldChange?: (hasErrors: boolean) => void;
  onValueChange?: (value: Record<string, unknown>) => void;
}

export interface ContractWorkingTimeModelFormHandle {
  submit: () => Promise<void>;
  validate: () => Promise<unknown>;
  hasErrors: () => boolean;
}

const ContractWorkingTimeModelForm = forwardRef<
  ContractWorkingTimeModelFormHandle,
  ContractWorkingTimeModelFormProps
>(
  (
    {
      showSaveButton = true,
      isNewContract = false,
      initialValues,
      onFieldChange,
      onValueChange,
    },
    ref,
  ) => {
    const { initialWorkingTimeModelArray } = useWorkingTimeModel();
    const addNewTableEntry = useAddNewTableEntry();

    const {
      updateWorkingContractConditionsData,
      isAdmin,
      selectedTableEntryData,
      effectiveWorkingContractConditionsData,
    } = useAppData();
    const contract = isNewContract ? undefined : selectedTableEntryData;

    const config = getWorkingContractWorkingTimeModelConfig(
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
              workingTimeMode: value?.workingTimeMode || 'simple',
              workingHoursPerPeriod: value?.workingHoursPerPeriod ?? 0,
              workingHoursPeriodType: value?.workingHoursPeriodType || '',
              workingTimeModelId: value?.workingTimeModelId || '',
              maxHoursPerWeek: value?.maxHoursPerWeek ?? 0,
              maxHoursPerYear: value?.maxHoursPerYear ?? 0,
            },
          });
        } catch {
          return 'Failed to update contract settings';
        }
      },
    });

    const formValues = useStore(form.store, (state) => state.values);

    // Expose a submit() that throws on any validation or onSubmit error
    useImperativeHandle(ref, () => ({
      async submit() {
        console.log('[submit] ContractWorkingTimeForm');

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
          'workingTimeMode',
          'workingHoursPerPeriod',
          'workingHoursPeriodType',
          'maxHoursPerWeek',
          'maxHoursPerYear',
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
          'workingTimeMode',
          'workingHoursPerPeriod',
          'workingHoursPeriodType',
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

    const itemsAccordion = initialWorkingTimeModelArray
      .filter((item) => {
        if (isAdmin) {
          // Admin sieht alle Modelle
          return true;
        }

        // Nicht-Admin: Zeige nur, wenn das Modell relevant ist
        const relevantWorkingConditions =
          effectiveWorkingContractConditionsData;

        if (!relevantWorkingConditions) {
          // Keine aktive Bedingung -> nichts anzeigen
          return false;
        }

        const relevantWorkingTimeModelIds =
          relevantWorkingConditions.map((item) => item.workingTimeModelId) ||
          [];

        return (
          item.id === relevantWorkingTimeModelIds.find((id) => id === item.id)
        );
      })
      .map((wtm) => {
        const result = countEmployeesWithWorkingTimeModel({
          users: UserData,
          contracts: WorkingContractConditionsData,
          workingTimeModelId: wtm.id,
        });

        return {
          id: wtm.id,
          content: {
            name: wtm.workingTimeModelName,
            assignedEmployees: `${result} Mitarbeiter zugewiesen`,
            status: wtm.workingTimeModelIsActive,
          },
          expandedContent: <WorkingTimeModelTable />,
        };
      });


    return (
      <BaseForm
        title="Arbeitsstunden"
        description="Hier legen Sie fest, wie viele Stunden Mitarbeitende innerhalb eines bestimmten Zeitraums arbeiten sollen. Sie können entweder eine flexible Gesamtstundenzahl definieren oder ein detailliertes Arbeitszeitmodell auswählen bzw. neu anlegen."
        onSubmit={() => form.handleSubmit()}
      >
        <div className="mb-8 space-y-4">
          {/* Auswahl: Modus der Arbeitszeitdefinition */}
          <form.AppField name="workingTimeMode">
            {(field) => (
              <field.RadioButtonField
                name="workingTimeMode"
                label="Arbeitszeit festlegen"
                description="Wählen Sie aus, ob Sie nur die Vertragsstunden angeben oder ein detailliertes Arbeitszeitmodell festlegen möchten."
                value={field.state.value}
                onChange={(value) =>
                  field.handleChange(
                    value as Parameters<typeof field.handleChange>[0],
                  )
                }
                readOnly={!isAdmin}
                required
                options={[
                  {
                    label: 'Nur Vertragsstunden angeben',
                    value: 'simple',
                  },
                  {
                    label: 'Arbeitszeitmodell festlegen',
                    value: 'model',
                  },
                ]}
              />
            )}
          </form.AppField>

          {formValues.workingTimeMode === 'simple' && (
            <>
              {/* Vertragsstunden */}
              <div className="w-2/3">
                {/* <Heading as="h2" size="md" className="mb-2">
                Vertragsstunden
              </Heading> */}
                <Text size="sm" variant="subtle" className="mb-2">
                  Definieren Sie die Anzahl der Stunden, die vertraglich pro
                  Zeitraum zu leisten sind, sowie den Zeitraum, in dem diese
                  Stunden flexibel erbracht werden können.
                </Text>
                <div className="flex items-center gap-4 w-full mb-6">
                  <div className="flex-1">
                    <form.AppField
                      name="workingHoursPerPeriod"
                      validators={validateField.handlers(
                        workingContractWorkingTimeModelSchema.workingHoursPerPeriod,
                      )}
                    >
                      {(field) => (
                        <div className="mt-1">
                          <field.TimeConverterField
                            label=""
                            readOnly={!isAdmin}
                            required
                          />
                        </div>
                      )}
                    </form.AppField>
                  </div>
                  <div className="px-4 font-medium">Pro</div>
                  <div className="flex-1">
                    <form.AppField
                      name="workingHoursPeriodType"
                      validators={validateField.handlers(
                        workingContractWorkingTimeModelSchema.workingHoursPeriodType,
                      )}
                    >
                      {(field) => (
                        <field.SelectField
                          label=""
                          readOnly={!isAdmin}
                          required
                          options={[
                            { value: 'day', label: 'Tag' },
                            { value: 'week', label: 'Woche' },
                            { value: 'month', label: 'Monat' },
                            { value: 'year', label: 'Jahr' },
                          ]}
                        />
                      )}
                    </form.AppField>
                  </div>
                </div>
              </div>
            </>
          )}

          {formValues.workingTimeMode === 'model' && (
            <>
              {/* Arbeitstage */}
              <div className="mb-6 w-2/3">
                {/* <Heading as="h2" size="md" className="mb-2">
                Arbeitstage
              </Heading> */}
                <Text size="sm" variant="subtle" className="mb-2">
                  Wählen Sie ein detailliertes Arbeitszeitmodell aus: Sie können
                  entweder ein völlig neues Arbeitszeitmodell definieren oder
                  ein bestehendes Modell auswählen.
                </Text>
              </div>

              {/* WorkingTimeModelTable */}
              {isAdmin && (
                <Button
                  variant="default"
                  onClick={() => {
                    addNewTableEntry({ key: 'workingTimeModelId' });
                  }}
                >
                  Arbeitszeitmodell hinzufügen
                </Button>
              )}

              <form.AppField name="workingTimeModelId">
                {(field) => (
                  <field.RadioAccordionField
                    name="workingTimeModelId"
                    className="w-2/3"
                    value={field.state.value}
                    onChange={(value) =>
                      field.handleChange(
                        value as Parameters<typeof field.handleChange>[0],
                      )
                    }
                    readOnly={!isAdmin}
                    options={itemsAccordion}
                  />
                )}
              </form.AppField>
            </>
          )}

          {/* Max-Stunden Felder */}
          <div className="w-2/3 space-y-4">
            <form.AppField
              name="maxHoursPerWeek"
              validators={validateField.handlers(
                workingContractWorkingTimeModelSchema.maxHoursPerWeek,
              )}
            >
              {(field) => (
                <field.TextField
                  label="Max. zulässige Stunden pro Woche"
                  type="number"
                  readOnly={!isAdmin}
                  description="Geben Sie an, wie viele Arbeitsstunden pro Woche höchstens erlaubt sind."
                />
              )}
            </form.AppField>

            <form.AppField
              name="maxHoursPerYear"
              validators={validateField.handlers(
                workingContractWorkingTimeModelSchema.maxHoursPerYear,
              )}
            >
              {(field) => (
                <field.TextField
                  label="Max. zulässige Stunden pro Jahr"
                  type="number"
                  readOnly={!isAdmin}
                  description="Legen Sie fest, wie viele Arbeitsstunden pro Jahr maximal geleistet werden dürfen."
                />
              )}
            </form.AppField>
          </div>
        </div>

        {isAdmin && showSaveButton && (
          <form.AppForm>
            <form.SubscribeButton variant="default" label="Speichern" />
          </form.AppForm>
        )}
      </BaseForm>
    );
  },
);

ContractWorkingTimeModelForm.displayName = 'ContractWorkingTimeModelForm';
export default ContractWorkingTimeModelForm;
