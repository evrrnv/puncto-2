// LocationUser.types.ts
import { SelectionSet } from 'aws-amplify/api';

import utils from '@/utils';
import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const LocationUserSelectionSet = [
  'id',
  'userID',
  'locationID',
  'user.username',
  'location.locationName',
  'createdAt',
  'updatedAt',
  'user.*',
] as const;

export type LocationUser = SelectionSet<
  Schema['LocationUser']['type'],
  typeof LocationUserSelectionSet
>;

export type CreateLocationUserInput = Schema['LocationUser']['createType'];
export type UpdateLocationUserInput = Schema['LocationUser']['updateType'];

export const LocationUserTypeKeys: TypeKeysEnum<LocationUser> = {
  id: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.id,
  },
  userID: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.userID,
  },
  locationID: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.locationID,
  },
  user: {
    type: 'entity',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: true,
    formatter: (d) => d.user?.username ?? '-',
  },
  location: {
    type: 'entity',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: true,
    formatter: (d) => d.location?.locationName ?? '-',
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

export const isKeyOfLocationUser = (key: string): key is keyof LocationUser =>
  key in LocationUserTypeKeys;
