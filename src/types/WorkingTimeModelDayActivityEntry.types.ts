// WorkingTimeModelDayActivityEntry.types.ts
import { SelectionSet } from 'aws-amplify/api';

import utils from '@/utils';
import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const WorkingTimeModelDayActivityEntrySelectionSet = [
  'id',
  'workingTimeModelDayID',
  'locationActivityType.activityTypeLabel',
  'requestedActivityClockStartTime',
  'requestedActivityClockEndTime',
  'requestedActivityDuration',
  'createdAt',
  'updatedAt',
] as const;

export type WorkingTimeModelDayActivityEntry = SelectionSet<
  Schema['WorkingTimeModelDayActivityEntry']['type'],
  typeof WorkingTimeModelDayActivityEntrySelectionSet
>;

export type CreateWorkingTimeModelDayActivityEntryInput =
  Schema['WorkingTimeModelDayActivityEntry']['createType'];
export type UpdateWorkingTimeModelDayActivityEntryInput =
  Schema['WorkingTimeModelDayActivityEntry']['updateType'];

export const WorkingTimeModelDayActivityEntryTypeKeys: TypeKeysEnum<{
  id: string;
  workingTimeModelDayID: string;
  activityType: string;
  startTime: string;
  endTime: string;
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
  workingTimeModelDayID: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: true,
    formatter: (d) => d.workingTimeModelDayID,
  },
  activityType: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: true,
    formatter: (d) => d.activityType,
  },
  startTime: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.startTime,
  },
  endTime: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.endTime,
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

export const isKeyOfWorkingTimeModelDayActivityEntry = (
  key: string,
): key is keyof WorkingTimeModelDayActivityEntry =>
  key in WorkingTimeModelDayActivityEntryTypeKeys;
