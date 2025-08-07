// WorkingTimeModelDay.types.ts
import { SelectionSet } from 'aws-amplify/api';

import utils from '@/utils';
import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const WorkingTimeModelDaySelectionSet = [
  'id',
  'workingTimeModelID', // updated to match schema key
  'weekday', // updated to match schema key
  // Remove 'startTime' and 'endTime' if not present in the schema
  'createdAt',
  'updatedAt',
] as const;

export type WorkingTimeModelDay = SelectionSet<
  Schema['WorkingTimeModelDay']['type'],
  typeof WorkingTimeModelDaySelectionSet
>;

export type CreateWorkingTimeModelDayInput =
  Schema['WorkingTimeModelDay']['createType'];
export type UpdateWorkingTimeModelDayInput =
  Schema['WorkingTimeModelDay']['updateType'];

export const WorkingTimeModelDayTypeKeys: TypeKeysEnum<{
  id: string;
  workingTimeModelID: string;
  weekday:
    | 'Monday'
    | 'Tuesday'
    | 'Wednesday'
    | 'Thursday'
    | 'Friday'
    | 'Saturday'
    | 'Sunday';
  startTime?: string;
  endTime?: string;
  isWorkingDay: boolean;
  createdAt: string;
  updatedAt: string;
}> = {
  id: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.id,
  },
  workingTimeModelID: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: true,
    formatter: (d) => d.workingTimeModelID,
  },
  weekday: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.weekday,
  },
  startTime: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.startTime ?? '-',
  },
  endTime: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.endTime ?? '-',
  },
  isWorkingDay: {
    type: 'boolean',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => (d.isWorkingDay ? 'Ja' : 'Nein'),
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

export const isKeyOfWorkingTimeModelDay = (
  key: string,
): key is keyof WorkingTimeModelDay => key in WorkingTimeModelDayTypeKeys;
