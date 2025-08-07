import { SelectionSet } from 'aws-amplify/api';

import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const GenderTypeSelectionSet = [
  'id',
  'genderTypeLabel',
  'genderTypeIsActive',
  'organisationID',
  'organisation.*',
  'createdAt',
  'updatedAt',
] as const;

export type GenderType = SelectionSet<
  Schema['GenderType']['type'],
  typeof GenderTypeSelectionSet
>;

export type CreateGenderTypeInput = Schema['GenderType']['createType'];
export type UpdateGenderTypeInput = Schema['GenderType']['updateType'];

export const GenderTypeTypeKeys: TypeKeysEnum<GenderType> = {
  id: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.id,
  },
  genderTypeLabel: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: true,
    formatter: (d) => d.genderTypeLabel,
  },
  genderTypeIsActive: {
    type: 'boolean',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.genderTypeIsActive.toString(),
  },
  organisationID: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.organisationID,
  },
  organisation: {
    type: 'entity',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.organisation?.organisationName ?? '-',
  },
  createdAt: {
    type: 'datetime',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.createdAt,
  },
  updatedAt: {
    type: 'datetime',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.updatedAt,
  },
};

export const isKeyOfGenderType = (key: string): key is keyof GenderType =>
  key in GenderTypeTypeKeys;
