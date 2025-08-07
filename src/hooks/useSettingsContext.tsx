'use client';

import { createContext, ReactNode, useContext } from 'react';

interface LayoutContextType {
  settingsComponent: ReactNode;
  setSettingsComponent: (component: ReactNode) => void;
}

export const LayoutContext = createContext<LayoutContextType | undefined>(
  undefined,
);

export const useSettingsContext = () => {
  const context = useContext(LayoutContext);

  if (!context) {
    throw new Error(
      'useSettingsContext must be used within a SettingsProvider',
    );
  }
  return context;
};
