import { SuitcaseWork } from '@/assets/icons';
import EmployeeAccountSettingsForm from '@/modules/settings/employee/components/EmployeeAccountSettingsForm';
import { USER_GROUPS } from '@/utils/constants';

const userLogin = {
  key: 'account',
  path: '/settings/account',
  section: 'settingsPersonalAccount',
  title: 'Zugangsdaten',
  element: <EmployeeAccountSettingsForm />,
  icon: <SuitcaseWork />,
  groups: [USER_GROUPS.ADMIN, USER_GROUPS.EMPLOYEE],
  navigation: true,
  breadcrumbs: true,
  sectionSidebar: 'none' as const,
  sectionTabs: 'none' as const,
  level: 0,
  indented: false,
  isWithParam: false,
  disabled: false,
  children: {},
};

export default userLogin;
