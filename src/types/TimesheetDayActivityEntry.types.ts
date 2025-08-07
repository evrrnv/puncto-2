import { SelectionSet } from 'aws-amplify/api';

import { Schema } from '@/queryClient';

import { TypeKeysEnum } from './General.types';

export const TimesheetDayActivityEntrySelectionSet = [
  'id',
  'recordedActivityClockStartTime',
  'recordedActivityClockEndTime',
  'sameActivityOrder',
  'recordedDevice',
  'timesheetDayEntryID',
  'locationActivityTaskID',
  'createdAt',
  'updatedAt',
] as const;

export type TimesheetDayActivityEntry = SelectionSet<
  Schema['TimesheetDayActivityEntry']['type'],
  typeof TimesheetDayActivityEntrySelectionSet
>;

export const TimesheetDayActivityEntryTypeKeys: TypeKeysEnum<TimesheetDayActivityEntry> =
  {
    id: {
      type: 'id',
      isArray: false,
      isRequired: true,
      isSortable: false,
      isSearchable: false,
      formatter: (d) => d.id,
    },
    recordedActivityClockStartTime: {
      type: 'datetime',
      isArray: false,
      isRequired: false,
      isSortable: true,
      isSearchable: false,
      formatter: (d) => d.recordedActivityClockStartTime ?? '',
    },
    recordedActivityClockEndTime: {
      type: 'datetime',
      isArray: false,
      isRequired: false,
      isSortable: true,
      isSearchable: false,
      formatter: (d) => d.recordedActivityClockEndTime ?? '',
    },
    sameActivityOrder: {
      type: 'integer',
      isArray: false,
      isRequired: true,
      isSortable: true,
      isSearchable: false,
      formatter: (d) => d.sameActivityOrder.toString(),
    },
    recordedDevice: {
      type: 'enum',
      isArray: false,
      isRequired: false,
      isSortable: false,
      isSearchable: false,
      formatter: (d) => d.recordedDevice ?? '-',
    },
    timesheetDayEntryID: {
      type: 'id',
      isArray: false,
      isRequired: true,
      isSortable: false,
      isSearchable: false,
      formatter: (d) => d.timesheetDayEntryID,
    },
    locationActivityTaskID: {
      type: 'id',
      isArray: false,
      isRequired: true,
      isSortable: false,
      isSearchable: false,
      formatter: (d) => d.locationActivityTaskID,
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

export const isKeyOfTimesheetDayActivityEntry = (
  key: string,
): key is keyof TimesheetDayActivityEntry =>
  key in TimesheetDayActivityEntryTypeKeys;
