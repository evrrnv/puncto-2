import { SelectionSet } from 'aws-amplify/api';

import utils from '@/utils';
import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const OrganisationDayCategorySelectionSet = [
  'id',
  'dayCategoryLabel',
  'dayCategoryBillable',
  'dayCategoryIsActive',
  'organisationID',
  'organisation.organisationName',
  'createdAt',
  'updatedAt',
] as const;

export type OrganisationDayCategory = SelectionSet<
  Schema['OrganisationDayCategory']['type'],
  typeof OrganisationDayCategorySelectionSet
>;

export type CreateOrganisationDayCategoryInput =
  Schema['OrganisationDayCategory']['createType'];
export type UpdateOrganisationDayCategoryInput =
  Schema['OrganisationDayCategory']['updateType'];

export const OrganisationDayCategoryTypeKeys: TypeKeysEnum<OrganisationDayCategory> =
  {
    id: {
      type: 'id',
      isArray: false,
      isRequired: true,
      isSortable: true,
      isSearchable: false,
      formatter: (d) => d.id,
    },
    dayCategoryLabel: {
      type: 'string',
      isArray: false,
      isRequired: true,
      isSortable: true,
      isSearchable: true,
      formatter: (d) => d.dayCategoryLabel,
    },
    dayCategoryBillable: {
      type: 'boolean',
      isArray: false,
      isRequired: true,
      isSortable: true,
      isSearchable: false,
      formatter: (d) => (d.dayCategoryBillable ? 'Yes' : 'No'),
    },
    dayCategoryIsActive: {
      type: 'boolean',
      isArray: false,
      isRequired: true,
      isSortable: true,
      isSearchable: false,
      formatter: (d) => (d.dayCategoryIsActive ? 'Active' : 'Inactive'),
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
      isRequired: false,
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
  };

export const isKeyOfOrganisationDayCategory = (
  key: string,
): key is keyof OrganisationDayCategory =>
  key in OrganisationDayCategoryTypeKeys;
