'use client';

import { useAppData } from '@/hooks';

import { BaseForm } from '../../components/BaseForm';
import { useAppForm } from '../../hooks/form';
import { getOrganisationGeneralSettingsConfig } from '../config/organization-config';
import { organisationGeneralSettingsSchema } from '../schemas/organisation-schema';

export default function OrganisationGeneralSettingsForm() {
  const { organisationData, updateOrganisationData } = useAppData();
  const organization = organisationData;

  const config = getOrganisationGeneralSettingsConfig(organization);

  const form = useAppForm({
    ...config,
    onSubmit: async ({ value }) => {
      try {
        await updateOrganisationData({
          currency: value?.currency || '',
          timezone: value?.timezone || '',
          weekConfig: value?.weekConfig || '',
          lang: value?.lang || '',
        });
      } catch {
        return 'Failed to update organization settings';
      }
    },
  });

  if (!organization) return null;

  return (
    <BaseForm
      title="Allgemeine Informationen"
      description="Legen Sie grundlegende Einstellungen wie Sprache, Währung und Zeitzone für Ihr Firmenkonto fest. Diese Anpassungen wirken sich auf die gesamte Anwendung aus und sorgen für eine korrekte Anzeige zeit- und ortsbezogener Daten."
      onSubmit={() => form.handleSubmit()}
    >
      <div className="space-y-4 mb-8 w-2/3">
        <form.AppField
          name="currency"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationGeneralSettingsSchema.currency.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.SelectField
              label="Währung"
              className="mb-6"
              options={[
                { value: 'us', label: 'USD' },
                { value: 'eu', label: 'EUR' },
                { value: 'gb', label: 'GBP' },
              ]}
            />
          )}
        </form.AppField>

        <form.AppField
          name="lang"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationGeneralSettingsSchema.lang.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.SelectField
              label="Sprache"
              className="mb-6"
              options={[
                { value: 'en', label: 'English' },
                { value: 'de', label: 'Deutsch' },
              ]}
            />
          )}
        </form.AppField>

        <form.AppField
          name="timezone"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationGeneralSettingsSchema.timezone.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.SelectField
              label="Zeitzone"
              className="mb-6"
              options={[
                { value: 'Europe/Berlin', label: 'Europe/Berlin' },
                { value: 'America/New_York', label: 'America/New_York' },
                { value: 'Asia/Tokyo', label: 'Asia/Tokyo' },
              ]}
            />
          )}
        </form.AppField>

        <form.AppField
          name="weekConfig"
          validators={{
            onChange: ({ value }) => {
              const result =
                organisationGeneralSettingsSchema.weekConfig.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.SelectField
              label="Konfiguration der Wochen im Monat"
              description="Wie viele Wochen hat ein Monat im Durchschnitt? Dies kann sich auf die Berechnungen der Anzahl der von den Mitarbeitenden geleisteten Arbeitsstunden auswirken."
              className="mb-6"
              options={[
                { value: 'week', label: 'Wochen im Jahr' },
                { value: 'day', label: 'Tage im Jahr' },
              ]}
            />
          )}
        </form.AppField>
      </div>

      <form.AppForm>
        <form.SubscribeButton variant="default" label="Speichern" />
      </form.AppForm>
    </BaseForm>
  );
}
