import { defineStorage } from '@aws-amplify/backend';

export const storage = defineStorage({
  name: 'puncto',
  access: (allow) => ({
    'user/*': [
      allow.authenticated.to(['read', 'write', 'delete']),
      allow.groups(['Admin', 'manager']).to(['read', 'write', 'delete']),
      allow.groups(['user']).to(['read']),
    ],
  }),
});
