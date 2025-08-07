import { SelectionSet } from 'aws-amplify/api';

import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const OrganisationActivityTypeSelectionSet = [
  'id',
  'activityTypeLabel',
  'activityTypeBillable',
  'showCommentTextarea',
  'showTaskSelectField',
  'activityTypeIsActive',
  'organisationID',
  'createdAt',
  'updatedAt',
] as const;

export type OrganisationActivityType = SelectionSet<
  Schema['OrganisationActivityType']['type'],
  typeof OrganisationActivityTypeSelectionSet
>;

export type CreateOrganisationActivityTypeInput =
  Schema['OrganisationActivityType']['createType'];
export type UpdateOrganisationActivityTypeInput =
  Schema['OrganisationActivityType']['updateType'];

export const OrganisationActivityTypeTypeKeys: TypeKeysEnum<OrganisationActivityType> =
  {
    id: {
      type: 'id',
      isArray: false,
      isRequired: true,
      isSortable: true,
      isSearchable: false,
      formatter: (d) => d.id,
    },
    activityTypeLabel: {
      type: 'string',
      isArray: false,
      isRequired: true,
      isSortable: true,
      isSearchable: true,
      formatter: (d) => d.activityTypeLabel,
    },
    activityTypeBillable: {
      type: 'boolean',
      isArray: false,
      isRequired: true,
      isSortable: false,
      isSearchable: false,
      formatter: (d) => d.activityTypeBillable.toString(),
    },
    showCommentTextarea: {
      type: 'boolean',
      isArray: false,
      isRequired: true,
      isSortable: false,
      isSearchable: false,
      formatter: (d) => d.showCommentTextarea.toString(),
    },
    showTaskSelectField: {
      type: 'boolean',
      isArray: false,
      isRequired: true,
      isSortable: false,
      isSearchable: false,
      formatter: (d) => d.showTaskSelectField.toString(),
    },
    activityTypeIsActive: {
      type: 'boolean',
      isArray: false,
      isRequired: true,
      isSortable: true,
      isSearchable: false,
      formatter: (d) => d.activityTypeIsActive.toString(),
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

export const isKeyOfOrganisationActivityType = (
  key: string,
): key is keyof OrganisationActivityType =>
  key in OrganisationActivityTypeTypeKeys;
