'use client';

import { ReactNode, createContext } from 'react';

export type OpenDrawerConfig = {
  id?: string;
  content: ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
};

export type DrawerConfig = {
  id: string;
  content: ReactNode;
  isOpen: boolean;
  onClose: () => void;
};

export type DrawerContextType = {
  drawers: DrawerConfig[];
  openDrawer: (drawerConfig: OpenDrawerConfig) => void;
  closeDrawer: (id: string) => void;
  closeAllDrawers: () => void;
};

// Create the Drawer Context
export const DrawerContext = createContext<DrawerContextType | undefined>(
  undefined,
);
