import { AppRoute } from '@/types/routes';

import contracts from './contracts';
import employees from './employees';
import organisation from './organisation';
import userLogin from './settings/userLogin';
import userPersonal from './settings/userPersonal';

export const appRoutes: AppRoute[] = [
  contracts,
  employees,
  organisation,
  userLogin,
  userPersonal,
];
