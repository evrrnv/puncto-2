'use client';

import { forwardRef, useImperativeHandle, useState } from 'react';

import { useParams } from 'next/navigation';

import {
  Button,
  Chip,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  Text,
} from '@/components';
import { useAppData } from '@/hooks';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getOrganisationWorkingTimeModelConfig } from '../config/organization-config';
import { organisationWorkingTimeModelSchema } from '../schemas/organisation-schema';

interface WorkingTimeModelDefinitionFormProps {
  showSaveButton?: boolean;
}

export interface WorkingTimeModelDefinitionFormHandle {
  submit: () => Promise<void>;
}

const WorkingTimeModelDefinitionForm = forwardRef<
  WorkingTimeModelDefinitionFormHandle,
  WorkingTimeModelDefinitionFormProps
>(({}, ref) => {
  const {
    workingTimeModelData,
    updateWorkingTimeModelData,
    deleteWorkingTimeModelById,
  } = useAppData();
  const [isDrawerOpen, setDrawerOpen] = useState<boolean>(false);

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
    ...(config || {}),
    onSubmit: () => {
      setDrawerOpen(true);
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

  const handleStatusChange = ({ value }: { value: boolean }) => {
    const result = organisationWorkingTimeModelSchema.isActive.safeParse(value);
    if (!result.success) {
      return result.error.errors[0].message;
    }
    updateWorkingTimeModelData({
      id: workingTimeModel.id,
      workingTimeModelIsActive: result.data,
    });
  };

  return (
    <>
      <BaseForm
        title="Status und Löschung"
        description="Verwalten Sie den Status des Arbeitszeitmodelles und entfernen Sie nicht mehr benötigtes Arbeitszeitmodell dauerhaft aus Ihrem System."
        onSubmit={() => form.handleSubmit()}
      >
        <div className="mb-8 w-2/3">
          <form.AppField
            name="workingTimeModelIsActive"
            defaultValue={workingTimeModel.workingTimeModelIsActive}
            validators={{
              onChange: handleStatusChange,
            }}
          >
            {(field) => (
              <>
                <div className="pb-6 flex items-center space-x-2">
                  <field.SwitchField label="Status des Arbeitszeitmodelles" />
                  <Chip
                    variant={field.state.value ? 'success' : 'error'}
                    onClick={() => field.handleChange(!field.state.value)}
                    className="cursor-pointer"
                  >
                    {field.state.value ? 'Aktiv' : 'Inaktiv'}
                  </Chip>
                </div>
                <Text size="base" className="mb-2">
                  Arbeitszeitmodell entfernen
                </Text>

                <Text size="sm" variant="subtle" className="mb-8">
                  Löschen Sie das Arbeitszeitmodell dauerhaft aus dem System.
                  Diese Aktion kann nicht rückgängig gemacht werden.
                </Text>
              </>
            )}
          </form.AppField>
        </div>
        <form.AppForm>
          <form.SubscribeButton
            variant="default"
            label="Arbeitszeitmodell löschen"
          />
        </form.AppForm>
      </BaseForm>

      <Drawer open={isDrawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Arbeitszeitmodell wirklich löschen?</DrawerTitle>
            <DrawerDescription>
              Diese Aktion kann nicht rückgängig gemacht werden.
            </DrawerDescription>
          </DrawerHeader>

          <div className="px-4 py-2 space-y-2">
            <p>
              Bist du sicher, dass du das Arbeitszeitmodell löschen möchtest?
            </p>
          </div>

          <DrawerFooter>
            <Button
              variant="destructive"
              onClick={() => {
                deleteWorkingTimeModelById(workingTimeModel.id);
                setDrawerOpen(false);
              }}
            >
              Arbeitszeitmodell löschen
            </Button>
            <DrawerClose asChild>
              <Button variant="outline">Abbrechen</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
});

WorkingTimeModelDefinitionForm.displayName = 'WorkingTimeModelDefinitionForm';
export default WorkingTimeModelDefinitionForm;
