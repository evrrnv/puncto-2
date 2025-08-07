'use client';

import { useAppData } from '@/hooks';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getEmployeePersonalSettingsConfig } from '../config/employee-config';
import { employeeGeneralInformationSchema } from '../schemas/employee-schema';

export default function EmployeeGeneralInformation() {
  const { userData, updateUserData, isAdmin, genderData } = useAppData();
  const user = userData[0];


  const genderOptions = genderData
    .filter((gender) => gender.isActive)
    .map((gender) => ({
      label: gender.label,
      value: gender.id,
    }));


  const config = getEmployeePersonalSettingsConfig(user);

  const form = useAppForm({
    ...config,
    onSubmit: async ({ value }) => {
      try {
        await updateUserData({
          gender: value?.gender || '',
          firstName: value?.firstName || '',
          lastName: value?.lastName || '',
          email: value?.email || '',
          emailPrivat: value?.emailPrivat || '',
          phone: value?.phone || '',
          born: value?.born || '',
        });
      } catch {
        return 'Failed to update personal settings';
      }
    },
  });

  if (!user) return null;

  return (
    <BaseForm
      title="Allgemeine Informationen"
      // description="Hier können Sie Ihre private E-Mail-Adresse und Telefonnummer als Kontaktmöglichkeiten bearbeiten. Andere persönliche Informationen sind festgelegt und nicht editierbar."
      description={
        isAdmin
          ? 'Als Administrator können Sie alle persönlichen Informationen des Benutzers bearbeiten und aktualisieren.'
          : 'Hier können Sie Ihre private E-Mail-Adresse und Telefonnummer als Kontaktmöglichkeiten bearbeiten. Andere persönliche Informationen sind festgelegt und nicht editierbar.'
      }
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4 w-2/3">
        <form.AppField
          name="gender"
          validators={{
            onChange: ({ value }) => {
              const result =
                employeeGeneralInformationSchema.gender.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.SelectField
              label="Geschlecht"
              className="mb-6"
              options={genderOptions}
              placeholder="Wählen..."
            />
          )}
        </form.AppField>

        <form.AppField
          name="firstName"
          validators={{
            onChange: ({ value }) => {
              const result =
                employeeGeneralInformationSchema.firstName.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Vorname" readOnly={!isAdmin} />}
        </form.AppField>

        <form.AppField
          name="lastName"
          validators={{
            onChange: ({ value }) => {
              const result =
                employeeGeneralInformationSchema.lastName.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Nachname" readOnly={!isAdmin} />}
        </form.AppField>

        <form.AppField
          name="email"
          validators={{
            onChange: ({ value }) => {
              const result =
                employeeGeneralInformationSchema.email.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.TextField
              label="E-Mail Geschäftlich"
              type="email"
              readOnly={!isAdmin}
            />
          )}
        </form.AppField>

        <form.AppField
          name="emailPrivat"
          validators={{
            onChange: ({ value }) => {
              const result =
                employeeGeneralInformationSchema.emailPrivat.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="E-Mail Privat" type="email" />}
        </form.AppField>

        <form.AppField
          name="phone"
          validators={{
            onChange: ({ value }) => {
              const result =
                employeeGeneralInformationSchema.phone.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.TextField label="Telefonnummer (optional)" type="tel" />
          )}
        </form.AppField>

        <form.AppField
          name="born"
          validators={{
            onChange: ({ value }) => {
              const result =
                employeeGeneralInformationSchema.born.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.DateForm label="Geburtsdatum" readOnly={!isAdmin} />
          )}
        </form.AppField>
      </div>

      <form.AppForm>
        <form.SubscribeButton variant="default" label="Speichern" />
      </form.AppForm>
    </BaseForm>
  );
}
