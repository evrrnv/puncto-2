import { useContext } from 'react';

import { DrawerContext } from '@/context/DrawerContext';

// Custom hook for accessing and interacting with the Drawer Context
export const useDrawer = () => {
  const context = useContext(DrawerContext);

  if (!context) {
    throw new Error('useDrawer must be used within a DrawerProvider');
  }
  return context;
};
