'use client';

import { ReactNode, useState } from 'react';

import { nanoid } from 'nanoid';

import { DrawerContainer } from '@/components';

import { DrawerConfig, DrawerContext, OpenDrawerConfig } from './DrawerContext';

const DEFAULT_CONFIG = {
  isOpen: true,
  onClose: () => {},
};

export const DrawerProvider = ({ children }: { children: ReactNode }) => {
  const [drawers, setDrawers] = useState<DrawerConfig[]>([]);

  const openDrawer = (drawerConfig: OpenDrawerConfig) => {
    const { id } = drawerConfig;

    const drawerId = id ?? nanoid();

    setDrawers((prev) => {
      const existingDrawer = prev.find((d) => d.id === id);
      if (existingDrawer) {
        return prev.map((d) =>
          d.id === id
            ? { ...DEFAULT_CONFIG, ...drawerConfig, id: drawerId }
            : d,
        );
      }
      return [...prev, { ...DEFAULT_CONFIG, ...drawerConfig, id: drawerId }];
    });
  };

  const closeDrawer = (id: string) => {
    setDrawers((prev) =>
      prev.map((d) => (d.id === id ? { ...d, isOpen: false } : d)),
    );
  };

  const closeAllDrawers = () => {
    setDrawers([]);
  };

  return (
    <DrawerContext.Provider
      value={{ drawers, openDrawer, closeDrawer, closeAllDrawers }}
    >
      {children}
      <DrawerContainer />
    </DrawerContext.Provider>
  );
};
