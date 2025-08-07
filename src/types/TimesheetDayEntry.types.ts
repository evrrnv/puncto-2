import { SelectionSet } from 'aws-amplify/api';

import utils from '@/utils';
import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const TimesheetDayEntrySelectionSet = [
  'id',
  'dayDate',
  'dayEntryStatus',
  'createdAt',
  'updatedAt',
] as const;

export type TimesheetDayEntry = SelectionSet<
  Schema['TimesheetDayEntry']['type'],
  typeof TimesheetDayEntrySelectionSet
>;

export type CreateTimesheetDayEntryInput =
  Schema['TimesheetDayEntry']['createType'];
export type UpdateTimesheetDayEntryInput =
  Schema['TimesheetDayEntry']['updateType'];

export const TimesheetDayEntryTypeKeys: TypeKeysEnum<TimesheetDayEntry> = {
  id: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.id,
  },
  dayDate: {
    type: 'datetime',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) =>
      utils.dates.getDateInGermanFromAWSDateTimeFormat(d.dayDate),
  },
  dayEntryStatus: {
    type: 'enum',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.dayEntryStatus,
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

export const isKeyOfTimesheetDayEntry = (
  key: string,
): key is keyof TimesheetDayEntry => key in TimesheetDayEntryTypeKeys;
