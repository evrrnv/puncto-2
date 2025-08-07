import { SelectionSet } from 'aws-amplify/api';

import utils from '@/utils';
import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const OrganisationSelectionSet = [
  'id',
  'organisationName',
  'description',
  'industry',
  'currency',
  'timezone',
  'timeFormat',
  'language',
  'weekConfig',
  'automaticWorkingTimeApproval',
  'showDayCommentField',
  'headquarterLocationID',
  'createdAt',
  'updatedAt',
] as const;

export type Organisation = SelectionSet<
  Schema['Organisation']['type'],
  typeof OrganisationSelectionSet
>;

export type CreateOrganisationInput = Schema['Organisation']['createType'];
export type UpdateOrganisationInput = Schema['Organisation']['updateType'];

export const OrganisationTypeKeys: TypeKeysEnum<Organisation> = {
  id: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.id,
  },
  organisationName: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: true,
    formatter: (d) => d.organisationName,
  },
  description: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.description ?? '',
  },
  industry: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: true,
    formatter: (d) => d.industry,
  },
  currency: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.currency,
  },
  timezone: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.timezone,
  },
  language: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.language,
  },
  weekConfig: {
    type: 'enum',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.weekConfig,
  },
  headquarterLocationID: {
    type: 'id',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.headquarterLocationID ?? '',
  },
  createdAt: {
    type: 'datetime',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) =>
      utils.dates.getDateAndTimeInGermanFromAWSDateTimeFormat(d.createdAt) +
      ' Uhr',
  },
  updatedAt: {
    type: 'datetime',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) =>
      utils.dates.getDateAndTimeInGermanFromAWSDateTimeFormat(d.updatedAt) +
      ' Uhr',
  },
  timeFormat: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.timeFormat,
  },
  automaticWorkingTimeApproval: {
    type: 'boolean',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => (d.automaticWorkingTimeApproval ? 'Ja' : 'Nein'),
  },
  showDayCommentField: {
    type: 'boolean',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => (d.showDayCommentField ? 'Ja' : 'Nein'),
  },
};

export const isKeyOfOrganisation = (key: string): key is keyof Organisation =>
  key in OrganisationTypeKeys;
