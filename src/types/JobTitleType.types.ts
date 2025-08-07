import { SelectionSet } from 'aws-amplify/api';

import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const JobTitleTypeSelectionSet = [
  'id',
  'JobTitleTypeLabel',
  'JobTitleTypeIsActive',
  'organisationID',
  'createdAt',
  'updatedAt',
] as const;

export type JobTitleType = SelectionSet<
  Schema['JobTitleType']['type'],
  typeof JobTitleTypeSelectionSet
>;

export const JobTitleTypeTypeKeys: TypeKeysEnum<JobTitleType> = {
  id: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.id,
  },
  JobTitleTypeLabel: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: true,
    formatter: (d) => d.JobTitleTypeLabel,
  },
  JobTitleTypeIsActive: {
    type: 'boolean',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.JobTitleTypeIsActive.toString(),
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

export const isKeyOfJobTitleType = (key: string): key is keyof JobTitleType =>
  key in JobTitleTypeTypeKeys;
