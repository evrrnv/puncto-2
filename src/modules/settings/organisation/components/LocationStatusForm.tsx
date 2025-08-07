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
import { UserType } from '@/modules/timesheet/types';

import { BaseForm } from '../../components/BaseForm';
import { getEmployeeStatusConfig } from '../../employee/config/employee-config';
import { employeeStatusSchema } from '../../employee/schemas/employee-schema';
import { useAppForm } from '../../hooks/form';

export default function LocationStatusForm() {
  const { userData, updateUserData, deleteUserById } = useAppData();
  const user = userData[0] as UserType;
  const [isDrawerOpen, setDrawerOpen] = useState<boolean>(false);

  const config = user ? getEmployeeStatusConfig(user) : null;

  const form = useAppForm({
    ...(config || {}),
    onSubmit: () => {
      setDrawerOpen(true);
    },
  });

  if (!user || !config) return null;

  const handleStatusChange = ({ value }: { value: boolean }) => {
    const result = employeeStatusSchema.isActive.safeParse(value);
    if (!result.success) {
      return result.error.errors[0].message;
    }
    updateUserData({
      isActive: result.data,
    });
  };

  return (
    <>
      <BaseForm
        title="Status und Löschung"
        description="Verwalten Sie den Status des Standortes und entfernen Sie nicht mehr benötigte Standorte dauerhaft aus Ihrem System."
        onSubmit={() => form.handleSubmit()}
      >
        <div className="mb-8 w-2/3">
          <form.AppField
            name="isActive"
            defaultValue={user.isActive}
            validators={{
              onChange: handleStatusChange,
            }}
          >
            {(field) => (
              <>
                <div className="pb-6 flex items-center space-x-2">
                  <field.SwitchField label="Status des Standortes" />
                  <Chip
                    variant={field.state.value ? 'success' : 'error'}
                    onClick={() => field.handleChange(!field.state.value)}
                    className="cursor-pointer"
                  >
                    {field.state.value ? 'Aktiv' : 'Inaktiv'}
                  </Chip>
                </div>
                <Text size="base" className="mb-2">
                  Standort entfernen
                </Text>

                <Text size="sm" variant="subtle" className="mb-8">
                  Löschen Sie den Standort dauerhaft aus dem System. Diese
                  Aktion kann nicht rückgängig gemacht werden.
                </Text>
              </>
            )}
          </form.AppField>
        </div>
        <form.AppForm>
          <form.SubscribeButton variant="default" label="Standort löschen" />
        </form.AppForm>
      </BaseForm>

      <Drawer open={isDrawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Standort wirklich löschen?</DrawerTitle>
            <DrawerDescription>
              Diese Aktion kann nicht rückgängig gemacht werden.
            </DrawerDescription>
          </DrawerHeader>

          <div className="px-4 py-2 space-y-2">
            <p>Bist du sicher, dass du den Standort löschen möchtest?</p>
          </div>

          <DrawerFooter>
            <Button
              variant="destructive"
              onClick={() => {
                deleteUserById(user.id);
                setDrawerOpen(false);
              }}
            >
              Standort löschen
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
