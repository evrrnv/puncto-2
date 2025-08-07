import { SelectionSet } from 'aws-amplify/api';

import utils from '@/utils';
import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const UserSelectionSet = [
  'id',
  'username',
  'firstName',
  'lastName',
  'emailWork',
  'emailPrivate',
  'phoneNumber',
  'lastActive',
  'isUserActive',
  'organisationID',
  'createdAt',
  'updatedAt',
] as const;

export type User = SelectionSet<
  Schema['User']['type'],
  typeof UserSelectionSet
>;

export type CreateUserInput = Schema['User']['createType'];
export type UpdateUserInput = Schema['User']['updateType'];

export const UserTypeKeys: TypeKeysEnum<User> = {
  id: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (data) => data.id,
  },
  username: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: true,
    formatter: (data) => data.username,
  },
  firstName: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: true,
    formatter: (data) => data.firstName,
  },
  lastName: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: true,
    formatter: (data) => data.lastName,
  },
  emailWork: {
    type: 'email',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: true,
    formatter: (data) => data.emailWork,
  },
  emailPrivate: {
    type: 'email',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: true,
    formatter: (data) => data.emailPrivate ?? '',
  },
  phoneNumber: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: true,
    formatter: (data) => data.phoneNumber ?? '',
  },
  lastActive: {
    type: 'datetime',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (data) =>
      utils.dates.getDateAndTimeInGermanFromAWSDateTimeFormat(
        String(data.lastActive),
      ) + ' Uhr',
  },
  isUserActive: {
    type: 'boolean',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (data) => (data.isUserActive ? 'Ja' : 'Nein'),
  },
  organisationID: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (data) => data.organisationID,
  },
  createdAt: {
    type: 'datetime',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (data) =>
      utils.dates.getDateAndTimeInGermanFromAWSDateTimeFormat(data.createdAt) +
      ' Uhr',
  },
  updatedAt: {
    type: 'datetime',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (data) =>
      utils.dates.getDateAndTimeInGermanFromAWSDateTimeFormat(data.updatedAt) +
      ' Uhr',
  },
};

export const isKeyOfUser = (key: string): key is keyof User =>
  key in UserTypeKeys;
