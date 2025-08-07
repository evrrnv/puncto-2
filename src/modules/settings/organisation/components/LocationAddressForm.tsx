'use client';

import countries from '@/data/countries.json';
import { useAppData } from '@/hooks';

import { BaseForm } from '../../components/BaseForm';
import { getAddressSettingsConfig } from '../../config/form-config';
import { useAppForm } from '../../hooks/form';
import { postalAddressSchema } from '../../schemas/form-schema';

export default function LocationAddressForm() {
  const { organisationBranchData, setOrganisationBranchData } = useAppData();
  const branch = organisationBranchData[0];

  const config = getAddressSettingsConfig(branch);

  const form = useAppForm({
    ...config,
    onSubmit: async ({ value }) => {
      try {
        await setOrganisationBranchData([
          {
            ...branch,
            // isHeadquarters: value?.isHeadquarters || false,
            address: {
              ...branch.address,
              street: value?.street || '',
              houseNumber: value?.houseNumber || '',
              addressSuffix: value?.addressSuffix || '',
              postalCode: value?.postalCode || '',
              city: value?.city || '',
              country: value?.country || '',
            },
          },
        ]);
      } catch {
        return 'Failed to update branch address settings';
      }
    },
  });

  if (!branch) return null;

  return (
    <BaseForm
      title="Adresse"
      description="Hier können Sie die Adressinformationen Ihres Standortes definieren."
      onSubmit={() => form.handleSubmit()}
    >
      <div className="mb-8 space-y-4 w-2/3">
        <form.AppField
          name="street"
          validators={{
            onChange: ({ value }) => {
              const result = postalAddressSchema.street.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Straßenname" type="text" />}
        </form.AppField>

        <form.AppField
          name="houseNumber"
          validators={{
            onChange: ({ value }) => {
              const result = postalAddressSchema.houseNumber.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Hausnummer" type="text" />}
        </form.AppField>

        <form.AppField
          name="addressSuffix"
          validators={{
            onChange: ({ value }) => {
              const result = postalAddressSchema.addressSuffix.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.TextField label="Adresszusatz (optional)" type="text" />
          )}
        </form.AppField>

        <form.AppField
          name="postalCode"
          validators={{
            onChange: ({ value }) => {
              const result = postalAddressSchema.postalCode.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Postleitzahl" type="text" />}
        </form.AppField>

        <form.AppField
          name="city"
          validators={{
            onChange: ({ value }) => {
              const result = postalAddressSchema.city.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => <field.TextField label="Ort" type="text" />}
        </form.AppField>

        <form.AppField
          name="country"
          validators={{
            onChange: ({ value }) => {
              const result = postalAddressSchema.country.safeParse(value);
              if (!result.success) {
                return result.error.errors[0].message;
              }
            },
          }}
        >
          {(field) => (
            <field.SelectField
              label="Land"
              className="mb-6"
              options={Object.entries(countries).map(([code, name]) => ({
                value: code,
                label: name,
              }))}
              placeholder="Wählen..."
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
