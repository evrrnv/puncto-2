'use client';

import { createContext } from 'react';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
type SettingsContextType = {};

// Create the Data Context
const settingsContext = createContext<SettingsContextType | undefined>(
  undefined,
);

export default settingsContext;
