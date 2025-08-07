import { QueryClient } from '@tanstack/react-query';
import { generateClient } from 'aws-amplify/data';

import type { Schema } from '../amplify/data/resource';

export const queryClient = new QueryClient();

export const client = generateClient<Schema>();

export type { Schema } from '../amplify/data/resource';

export enum QueryKeys {
  CognitoUsers = 'cognitoUsers',
  Users = 'users',
  UserSessions = 'userSessions',
  Locations = 'locations',
  Organisations = 'organisations',
}
