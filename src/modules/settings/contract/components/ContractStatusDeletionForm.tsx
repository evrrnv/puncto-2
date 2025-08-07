import { useState } from 'react';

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
import { WorkingContractConditionsDataType } from '@/modules/timesheet/types';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getWorkingContractStatusDeletionConfig } from '../config/working-contract-config';
import { workingContractStatusDeletionSchema } from '../schemas/working-contract-schema';

interface ContractStatusDeletionFormProps {
  isNewContract?: boolean;
}

export default function ContractStatusDeletionForm({
  isNewContract = false,
}: ContractStatusDeletionFormProps) {
  const {
    selectedTableEntryData,
    updateWorkingContractConditionsData,
    deleteWorkingContractConditionsById,
  } = useAppData();
  const [isDrawerOpen, setDrawerOpen] = useState<boolean>(false);

  const contract = isNewContract
    ? undefined
    : (selectedTableEntryData as WorkingContractConditionsDataType);

  const config = getWorkingContractStatusDeletionConfig(contract);

  const form = useAppForm({
    ...(config || {}),
    onSubmit: () => {
      setDrawerOpen(true);
    },
  });

  if (!selectedTableEntryData || !config) return null;

  const handleStatusChange = ({ value }: { value: boolean }) => {
    const result =
      workingContractStatusDeletionSchema.isActive.safeParse(value);
    if (!result.success) {
      return result.error.errors[0].message;
    }

    updateWorkingContractConditionsData({
      updated: {
        isActive: result.data,
      },
      id: selectedTableEntryData.id,
    });
  };

  return (
    <>
      <BaseForm
        title="Status und Löschung"
        description="Verwalten Sie den Status der Vertragskonditionen und entfernen Sie nicht mehr benötigte Vertragskonditionen dauerhaft aus Ihrem System."
        onSubmit={() => form.handleSubmit()}
      >
        <div className="mb-8 w-2/3">
          <form.AppField
            name="isActive"
            defaultValue={
              (selectedTableEntryData as WorkingContractConditionsDataType)
                .isActive
            }
            validators={{
              onChange: handleStatusChange,
            }}
          >
            {(field) => (
              <>
                <div className="pb-6 flex items-center space-x-2">
                  <field.SwitchField label="Status der Vertragskonditionen" />
                  <Chip
                    variant={field.state.value ? 'success' : 'error'}
                    onClick={() => field.handleChange(!field.state.value)}
                    className="cursor-pointer"
                  >
                    {field.state.value ? 'Aktiv' : 'Inaktiv'}
                  </Chip>
                </div>
                <Text size="base" className="mb-2">
                  Vertragskonditionen entfernen
                </Text>

                <Text size="sm" variant="subtle" className="mb-8">
                  Löschen Sie die Vertragskonditionen dauerhaft aus dem System.
                  Diese Aktion kann nicht rückgängig gemacht werden.
                </Text>
              </>
            )}
          </form.AppField>
        </div>
        <form.AppForm>
          <form.SubscribeButton
            variant="default"
            label="Vertragskonditionen löschen"
          />
        </form.AppForm>
      </BaseForm>

      <Drawer open={isDrawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Vertragskonditionen wirklich löschen?</DrawerTitle>
            <DrawerDescription>
              Diese Aktion kann nicht rückgängig gemacht werden.
            </DrawerDescription>
          </DrawerHeader>

          <div className="px-4 py-2 space-y-2">
            <p>
              Bist du sicher, dass du die Vertragskonditionen löschen möchtest?
            </p>
          </div>

          <DrawerFooter>
            <Button
              variant="destructive"
              onClick={() => {
                deleteWorkingContractConditionsById(selectedTableEntryData.id);
                setDrawerOpen(false);
              }}
            >
              Vertragskonditionen löschen
            </Button>
            <DrawerClose asChild>
              <Button variant="outline">Abbrechen</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
}
