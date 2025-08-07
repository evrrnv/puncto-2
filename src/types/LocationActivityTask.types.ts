import { SelectionSet } from 'aws-amplify/api';

import utils from '@/utils';
import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const LocationActivityTaskSelectionSet = [
  'id',
  'activityTaskName',
  'description',
  'locationID',
  'location.locationName',
  'createdAt',
  'updatedAt',
] as const;

export type LocationActivityTask = SelectionSet<
  Schema['LocationActivityTask']['type'],
  typeof LocationActivityTaskSelectionSet
>;

export type CreateLocationActivityTaskInput =
  Schema['LocationActivityTask']['createType'];
export type UpdateLocationActivityTaskInput =
  Schema['LocationActivityTask']['updateType'];

export const LocationActivityTaskTypeKeys: TypeKeysEnum<LocationActivityTask> =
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

export const isKeyOfLocationActivityTask = (
  key: string,
): key is keyof LocationActivityTask => key in LocationActivityTaskTypeKeys;
