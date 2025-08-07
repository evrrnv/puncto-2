import { JSX } from 'react';

export type SettingsContentNavigationType = {
  id: string;
  title: string;
  children: SettingsConfigItemType[];
};

export type SettingsConfigItemType = {
  id: string;
  title: string;
  content: JSX.Element;
  children?: SettingsConfigItemType[];
  disabledChildren?: boolean;
};

export type SettingsItem = {
  id: string;
  title: string;
  content: JSX.Element;
  parentId: string | null;
  childrenId: string[];
  children: SettingsItem[];
};
