import { UserType, BaseAddressType } from '../../../timesheet/types';

export const getEmployeePersonalSettingsConfig = (user: UserType) => ({
  defaultValues: {
    gender: user?.gender || '',
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    emailPrivat: user?.emailPrivat || '',
    phone: user?.phone || '',
    born: user?.born || '',
  },
});

export const getEmployeeAddressSettingsConfig = (address: BaseAddressType) => ({
  defaultValues: {
    street: address?.street || '',
    houseNumber: address?.houseNumber || '',
    addressSuffix: address?.addressSuffix || '',
    postalCode: address?.postalCode || '',
    city: address?.city || '',
    country: address?.country || '',
  },
});

export const getEmployeeAccountsettingsConfig = (user: UserType) => ({
  defaultValues: {
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    newPasswordRepeat: '',
  },
});

export const getEmployeeStatusConfig = (user: UserType) => ({
  defaultValues: {
    isActive: user.isActive ?? false,
  },
});
