import { useContext } from 'react';

import AppDataContext from '@/context/AppDataContext';

// Custom hook for accessing and interacting with the App Data Context
export const useAppData = () => {
  const context = useContext(AppDataContext);

  if (!context) {
    throw new Error('useAppData must be used within a DataProvider');
  }
  return context;
};
