import { BaseAddressType } from '@/modules/timesheet/types';

export const getAddressSettingsConfig = <T extends BaseAddressType>(
  address: T,
) => ({
  defaultValues: {
    street: address?.street || '',
    houseNumber: address?.houseNumber || '',
    addressSuffix: address?.addressSuffix || '',
    postalCode: address?.postalCode || '',
    city: address?.city || '',
    country: address?.country || '',
  },
});
