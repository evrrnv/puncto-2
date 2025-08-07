'use client';
import { ReactNode } from 'react';

import SettingsContext from './SettingsContext';

// Data Provider to manage global state
const SettingsProvider = ({ children }: { children: ReactNode }) => {
  return (
    <SettingsContext.Provider value={{}}>{children}</SettingsContext.Provider>
  );
};

export default SettingsProvider;
