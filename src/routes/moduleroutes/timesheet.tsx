import TimeSheetPage from '@/app/timesheet/page';
import { SuitcaseWork } from '@/assets/icons';
import { AppRoute } from '@/types/routes';

const timesheet: AppRoute = {
  key: 'timesheet',
  path: '/timesheet',
  section: 'tracking',
  title: 'Timesheet',
  element: <TimeSheetPage />,
  icon: <SuitcaseWork />,
  groups: ['ADMIN', 'EMPLOYEE'],
  breadcrumbs: true,
  sectionSidebar: 'none',
  sectionTabs: 'none',
  navigation: true,
  level: 0,
  indented: false,
  isWithParam: false,
  disabled: false,
  children: {},
};

export default timesheet;
