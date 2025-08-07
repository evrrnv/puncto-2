'use client';

import { useAppData } from '@/hooks';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getEmployeeAccountsettingsConfig } from '../config/employee-config';
import { employeeAccountSettingsSchema } from '../schemas/employee-schema';

export default function EmployeeAccountSettingsForm() {
  const { userData, updateUserData, isAdmin } = useAppData();
  const user = userData[0];

  const config = getEmployeeAccountsettingsConfig(user);

  const form = useAppForm({
    ...config,
    onSubmit: async ({ value }) => {
      try {
        await updateUserData({
          email: value.email,
          password: value.newPassword || value.currentPassword,
        });
      } catch {
        return 'Failed to update account settings';
      }
    },
  });

  if (!user) return null;

  return (
    <BaseForm
      title="Zugangsdaten"
      description={
        isAdmin
          ? 'Hier können Sie die Zugangsdaten aktualisieren.'
          : 'Hier können Sie Ihr Passwort aktualisieren. Ihr Anmeldename ist festgelegt und kann nicht bearbeitet werden.'
      }
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 w-2/3">
        <div className="mb-4">
          <form.AppField
            name="email"
            validators={{
              onChange: ({ value }) => {
                const result =
                  employeeAccountSettingsSchema.email.safeParse(value);
                if (!result.success) {
                  return result.error.errors[0].message;
                }
              },
            }}
          >
            {(field) => (
              <field.TextField label="Kontoname" readOnly={!isAdmin} />
            )}
          </form.AppField>
        </div>

        <div className="mb-4">
          <form.AppField
            name="currentPassword"
            validators={{
              onChange: ({ value }) => {
                const result =
                  employeeAccountSettingsSchema.currentPassword.safeParse(
                    value,
                  );
                if (!result.success) {
                  return result.error.errors[0].message;
                }
              },
            }}
          >
            {(field) => <field.PasswordInputField label="Aktuelles Passwort" />}
          </form.AppField>
        </div>

        <div className="mb-4">
          <form.AppField
            name="newPassword"
            validators={{
              onChange: ({ value }) => {
                const result =
                  employeeAccountSettingsSchema.newPassword.safeParse(value);
                if (!result.success) {
                  return result.error.errors[0].message;
                }
              },
            }}
          >
            {(field) => <field.PasswordInputField label="Neues Passwort" />}
          </form.AppField>
        </div>

        <div className="mb-4">
          <form.AppField
            name="newPasswordRepeat"
            validators={{
              onChange: ({ value, fieldApi }) => {
                const result =
                  employeeAccountSettingsSchema.newPasswordRepeat.safeParse(
                    value,
                  );
                if (!result.success) {
                  return result.error.errors[0].message;
                }
                const newPassword = fieldApi.form.getFieldValue('newPassword');
                if (value !== newPassword) {
                  return 'Passwords do not match';
                }
              },
            }}
          >
            {(field) => (
              <field.PasswordInputField label="Neues Passwort wiederholen" />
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
