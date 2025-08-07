import { SelectionSet } from 'aws-amplify/api';

import utils from '@/utils';
import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const WorkingTimeModelSelectionSet = [
  'id',
  'workingTimeModelName',
  'description',
  'workingTimeModelIsActive',
  'createdAt',
  'updatedAt',
] as const;

export type WorkingTimeModel = SelectionSet<
  Schema['WorkingTimeModel']['type'],
  typeof WorkingTimeModelSelectionSet
>;

export type CreateWorkingTimeModelInput =
  Schema['WorkingTimeModel']['createType'];
export type UpdateWorkingTimeModelInput =
  Schema['WorkingTimeModel']['updateType'];

export const WorkingTimeModelTypeKeys: TypeKeysEnum<WorkingTimeModel> = {
  id: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.id,
  },
  workingTimeModelName: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: true,
    formatter: (d) => d.workingTimeModelName,
  },
  description: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.description ?? '',
  },
  workingTimeModelIsActive: {
    type: 'boolean',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.workingTimeModelIsActive.toString(),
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

export const isKeyOfWorkingTimeModel = (
  key: string,
): key is keyof WorkingTimeModel => key in WorkingTimeModelTypeKeys;
