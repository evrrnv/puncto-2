import { SelectionSet } from 'aws-amplify/api';

import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const EmploymentTypeSelectionSet = [
  'id',
  'employmentTypeLabel',
  'employmentTypeIsActive',
  'organisationID',
  'createdAt',
  'updatedAt',
] as const;

export type EmploymentType = SelectionSet<
  Schema['EmploymentType']['type'],
  typeof EmploymentTypeSelectionSet
>;

export const EmploymentTypeTypeKeys: TypeKeysEnum<EmploymentType> = {
  id: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.id,
  },
  employmentTypeLabel: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: true,
    formatter: (d) => d.employmentTypeLabel,
  },
  employmentTypeIsActive: {
    type: 'boolean',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.employmentTypeIsActive.toString(),
  },
  organisationID: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.organisationID,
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

export const isKeyOfEmploymentType = (
  key: string,
): key is keyof EmploymentType => key in EmploymentTypeTypeKeys;
