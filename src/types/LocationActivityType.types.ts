// LocationActivityType.types.ts
import { SelectionSet } from 'aws-amplify/api';

import utils from '@/utils';
import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const LocationActivityTypeSelectionSet = [
  'id',
  'activityTypeLabel',
  'activityTypeBillable',
  'showCommentTextarea',
  'showTaskSelectField',
  'activityTypeIsActive',
  'locationID',
  'location.locationName',
  'createdAt',
  'updatedAt',
] as const;

export type LocationActivityType = SelectionSet<
  Schema['LocationActivityType']['type'],
  typeof LocationActivityTypeSelectionSet
>;

export type CreateLocationActivityTypeInput =
  Schema['LocationActivityType']['createType'];
export type UpdateLocationActivityTypeInput =
  Schema['LocationActivityType']['updateType'];

export const LocationActivityTypeTypeKeys: TypeKeysEnum<LocationActivityType> =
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
      isSortable: true,
      isSearchable: false,
      formatter: (d) => (d.activityTypeBillable ? 'Yes' : 'No'),
    },
    showCommentTextarea: {
      type: 'boolean',
      isArray: false,
      isRequired: true,
      isSortable: false,
      isSearchable: false,
      formatter: (d) => (d.showCommentTextarea ? 'Yes' : 'No'),
    },
    showTaskSelectField: {
      type: 'boolean',
      isArray: false,
      isRequired: true,
      isSortable: false,
      isSearchable: false,
      formatter: (d) => (d.showTaskSelectField ? 'Yes' : 'No'),
    },
    activityTypeIsActive: {
      type: 'boolean',
      isArray: false,
      isRequired: true,
      isSortable: true,
      isSearchable: false,
      formatter: (d) => (d.activityTypeIsActive ? 'Active' : 'Inactive'),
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

export const isKeyOfLocationActivityType = (
  key: string,
): key is keyof LocationActivityType => key in LocationActivityTypeTypeKeys;
