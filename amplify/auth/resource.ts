import { defineAuth } from '@aws-amplify/backend';
import { listCognitoUsers } from '../functions/auth/list-cognito-users/resource';

export const auth = defineAuth({
  name: 'puncto',
  loginWith: {
    email: true,
  },
  groups: ['Admin', 'user', 'manager'],
  access: (allow) => [
    allow.resource(listCognitoUsers).to([
      // ActionMeta
      'manageUsers',
      'manageGroups',
      'manageGroupMembership',
      'manageUserDevices',
      'managePasswordRecovery',

      //ActionIam
      'addUserToGroup',
      'createUser',
      'deleteUser',
      'deleteUserAttributes',
      'disableUser',
      'enableUser',
      'forgetDevice',
      'getDevice',
      'getUser',
      'listDevices',
      'listGroupsForUser',
      'removeUserFromGroup',
      'resetUserPassword',
      'setUserMfaPreference',
      'setUserPassword',
      'setUserSettings',
      'updateDeviceStatus',
      'updateUserAttributes',

      'createGroup',
      'deleteGroup',
      'getGroup',
      'listUsers',
      'listUsersInGroup',
      'listGroups',
      'updateGroup',
    ]),
  ],
  userAttributes: {
    'custom:currentGroup': {
      dataType: 'String',
    },
    'custom:group': {
      dataType: 'String',
    },
    'custom:userID': {
      dataType: 'String',
    },
    'custom:username': {
      dataType: 'String',
    },
    'custom:fax': {
      dataType: 'String',
    },
  },
});
