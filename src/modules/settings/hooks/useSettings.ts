import { useContext } from 'react';

import settingsContext from '../context/SettingsContext';

export const useSettings = () => {
  const context = useContext(settingsContext);

  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }

  return context;
};
