import { SelectionSet } from 'aws-amplify/api';

import utils from '@/utils';
import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const LocationSelectionSet = [
  'id',
  'locationName',
  'description',
  'locationIsActive',
  'email',
  'website',
  'phoneNumber',
  'legalName',
  'vatID',
  'legalForm',
  'managingDirectorFirstName',
  'managingDirectorLastName',
  'registrationNumber',
  'automaticWorkingTimeApproval',
  'showDayCommentField',
  'organisationID',
  'organisation.*',
  'createdAt',
  'updatedAt',
] as const;

export type Location = SelectionSet<
  Schema['Location']['type'],
  typeof LocationSelectionSet
>;

export type CreateLocationInput = Schema['Location']['createType'];
export type UpdateLocationInput = Schema['Location']['updateType'];

export const LocationTypeKeys: TypeKeysEnum<Location> = {
  id: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.id,
  },
  locationName: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: true,
    formatter: (d) => d.locationName,
  },
  email: {
    type: 'email',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.email ?? '',
  },
  website: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.website ?? '',
  },
  phoneNumber: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.phoneNumber ?? '',
  },
  locationIsActive: {
    type: 'boolean',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.locationIsActive.toString(),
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
  organisationID: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.organisationID,
  },
  description: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.description ?? '',
  },
  automaticWorkingTimeApproval: {
    type: 'boolean',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.automaticWorkingTimeApproval?.toString() ?? '',
  },
  showDayCommentField: {
    type: 'boolean',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.showDayCommentField?.toString() ?? '',
  },
  legalName: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.legalName ?? '',
  },
  vatID: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.vatID ?? '',
  },
  legalForm: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.legalForm ?? '',
  },
  managingDirectorFirstName: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.managingDirectorFirstName ?? '',
  },
  managingDirectorLastName: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.managingDirectorLastName ?? '',
  },
  registrationNumber: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.registrationNumber ?? '',
  },
  organisation: {
    type: 'entity',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (data) => data.organisation?.organisationName ?? '-',
  },
};

export const isKeyOfLocation = (key: string): key is keyof Location =>
  key in LocationTypeKeys;
