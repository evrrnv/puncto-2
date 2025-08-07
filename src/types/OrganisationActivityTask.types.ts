import { SelectionSet } from 'aws-amplify/api';

import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const OrganisationActivityTaskSelectionSet = [
  'id',
  'activityTaskName',
  'description',
  'organisationID',
  'createdAt',
  'updatedAt',
] as const;

export type OrganisationActivityTask = SelectionSet<
  Schema['OrganisationActivityTask']['type'],
  typeof OrganisationActivityTaskSelectionSet
>;

export type CreateOrganisationActivityTaskInput =
  Schema['OrganisationActivityTask']['createType'];
export type UpdateOrganisationActivityTaskInput =
  Schema['OrganisationActivityTask']['updateType'];

export const OrganisationActivityTaskTypeKeys: TypeKeysEnum<OrganisationActivityTask> =
  {
    id: {
      type: 'id',
      isArray: false,
      isRequired: true,
      isSortable: true,
      isSearchable: false,
      formatter: (d) => d.id,
    },
    activityTaskName: {
      type: 'string',
      isArray: false,
      isRequired: true,
      isSortable: true,
      isSearchable: true,
      formatter: (d) => d.activityTaskName,
    },
    description: {
      type: 'string',
      isArray: false,
      isRequired: false,
      isSortable: false,
      isSearchable: false,
      formatter: (d) => d.description ?? '',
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

export const isKeyOfOrganisationActivityTask = (
  key: string,
): key is keyof OrganisationActivityTask =>
  key in OrganisationActivityTaskTypeKeys;
