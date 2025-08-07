import { SuitcaseWork } from '@/assets/icons';
import EmployeeAccountSettingsForm from '@/modules/settings/employee/components/EmployeeAccountSettingsForm';
import EmployeeAddressForm from '@/modules/settings/employee/components/EmployeeAddressForm';
import EmployeeGeneralInformation from '@/modules/settings/employee/components/EmployeeGeneralInformation';
import { USER_GROUPS } from '@/utils/constants';

const userPersonal = {
  key: 'settingsPersonal',
  path: '/settings/personal/general',
  section: 'settingsPersonalGeneralInformation',
  title: 'Persönliche Daten',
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
  children: {
    generalInformation: {
      key: 'settingsPersonalGeneralInformation',
      path: '/settings/personal/general',
      title: 'Allgemeine Informationen',
      element: <EmployeeGeneralInformation />,
      groups: [USER_GROUPS.ADMIN, USER_GROUPS.EMPLOYEE],
      level: 1,
      navigation: true,
      breadcrumbs: true,
      sectionSidebar: 'siblings' as const,
      sectionTabs: 'none' as const,
      indented: false,
      isWithParam: false,
      disabled: false,
      appendDynamicBreadcrumbChild: false,
    },
    address: {
      key: 'settingsPersonalAddress',
      path: '/settings/personal/address',
      title: 'Adresse',
      element: <EmployeeAddressForm />,
      groups: [USER_GROUPS.ADMIN, USER_GROUPS.EMPLOYEE],
      level: 1,
      navigation: true,
      breadcrumbs: true,
      sectionSidebar: 'siblings' as const,
      sectionTabs: 'none' as const,
      indented: false,
      isWithParam: false,
      disabled: false,
      appendDynamicBreadcrumbChild: false,
    },
  },
};

export default userPersonal;
