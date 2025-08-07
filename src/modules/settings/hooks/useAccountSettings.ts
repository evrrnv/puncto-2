import { useMemo } from 'react';

import { useAppData } from '@/hooks';

import { useAppForm } from './form';

export const useAccountSettings = () => {
  const { userData, updateUserData } = useAppData();
  const user = userData[0];

  const config = useMemo(() => {
    if (!user) return undefined;

    return {
      title: 'Zugangsdaten',
      description:
        'Hier können Sie Ihr Passwort aktualisieren. Ihr Anmeldename ist festgelegt und kann nicht bearbeitet werden.',
    };
  }, [user]);

  const form = useAppForm({
    defaultValues: {
      accountName: user?.email || '',
      currentPassword: '',
      newPassword: '',
      newPasswordRepeat: '',
    },
    onSubmit: async ({ value }) => {
      try {
        await updateUserData({
          email: value.accountName,
          password: value.newPassword || value.currentPassword,
        });
      } catch {
        return 'Failed to update account settings';
      }
    },
  });

  return {
    form,
    config,
    user,
  };
};
