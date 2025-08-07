import { SelectionSet } from 'aws-amplify/api';

import utils from '@/utils';
import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const LocationDayCategorySelectionSet = [
  'id',
  'dayCategoryLabel',
  'dayCategoryBillable',
  'dayCategoryIsActive',
  'locationID',
  'location.locationName',
  'createdAt',
  'updatedAt',
] as const;

export type LocationDayCategory = SelectionSet<
  Schema['LocationDayCategory']['type'],
  typeof LocationDayCategorySelectionSet
>;

export type CreateLocationDayCategoryInput =
  Schema['LocationDayCategory']['createType'];
export type UpdateLocationDayCategoryInput =
  Schema['LocationDayCategory']['updateType'];

export const LocationDayCategoryTypeKeys: TypeKeysEnum<LocationDayCategory> = {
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
  locationID: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.locationID,
  },
  location: {
    type: 'entity',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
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

export const isKeyOfLocationDayCategory = (
  key: string,
): key is keyof LocationDayCategory => key in LocationDayCategoryTypeKeys;
