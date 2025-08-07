// import { Dayjs } from 'dayjs';

import { AWSDateTime } from '@/types';

export type Locale = {
  id: string;
  code: string;
  label: string;
};

export type GlobalSettingsType = {
  localization: {
    availableLocales: Locale[];
  };
};

export type TeamMember = {
  id: string;
  role: 'lead' | 'contributor' | string; // Extend with other roles if needed
};

export type Team = {
  id: string;
  name: string;
  description: string;
  active: boolean;
  members: TeamMember[];
};

export type Project = {
  id: string;
  name: string;
  description: string;
  active: boolean;
  team: { id: string }[]; // Only storing team IDs inside the project
  isActivityTaskListExtendable: boolean;
};

export type TaskType = {
  id: string;
  assignment: string;
  validity: string;
  isActive: boolean;
};

export type GenderType = {
  id: string;
  label: string;
  isActive: boolean;
};

export type Branch = {
  id: string;
  name: string;
  description: string;
  type: string;
  isActive: boolean;
  // isHeadquarters: boolean;
  address: {
    id: string;
    street: string;
    houseNumber?: string;
    city: string;
    postalCode: string;
    country: string;
    region: string;
    addressSuffix?: string;
  };
  contact: {
    contactPersonFirstName: string | null;
    contactPersonLastName: string | null;
    phone: string;
    email: string;
    website: string;
  };
  legal: {
    isHeadquarters: boolean;
    managingDirectorFirstName: string | null;
    managingDirectorLastName: string | null;
    legalName: string | null;
    legalForm: string | null;
    registrationNumber: string | null;
    vatId: string | null;
  };
  timetrackingConfig: timetrackingConfigType;
};

export type OrganisationType = {
  id: string;
  name: string;
  industry: string;
  description: string;
  currency: string;
  timezone: string;
  weekConfig: string;
  lang: string;
  locations: Branch[];
  website: string;
  team: Team[];
  project: Project[];
  dayTypeOptionsId: string;
  activityTypesId: string;
  timetrackingConfig: timetrackingConfigType;
};

export type timetrackingConfigType = {
  automaticWorkingTimeApproval: boolean;
  showDayCommentField: boolean;
};

export type ActivityTypesTypeGroup = {
  id: string;
  activityTypes: ActivityTypesType[];
};

export type ActivityTypesType = {
  id: string;
  type: ActivityType;
  label: string;
  billable: boolean;
  showActivityCommentTextarea: boolean;
  showActivityTaskSelectField: boolean;
  isActive: boolean;
};

type ActivityType = 'work' | 'setup' | 'ride' | 'waiting' | 'break' | 'test';

type DayTypeOptionsTypeGroup = {
  id: string;
  dayTypeOptions: DayTypeOptionsType[];
};

type DayTypeOptionsType = {
  id: string;
  // value: string;
  label: string;
  billable: boolean;
  isActive: boolean;
};

// type EmploymentDataType = {
//   id: string;
//   employmentStartDate: Date;
//   employmentEndDate: Date | null;
//   employmentType: string;
//   employmentName: string;
//   employmentDescription: string;
//   employmentPosition: string;
//   isStartDate?: boolean;
//   isTrialPeriod?: boolean;
//   employmentTrialPeriodDate?: Date;
//   employmentWorkingHours?: number;
//   employmentWorkingWeek?: string;
//   employmentMaxStundenPerWeek?: number;
//   employmentMaxStundenPerYear?: number;
// };

export type UserType = {
  id: string;
  role: string;
  gender: string;
  firstName: string;
  lastName: string;
  password: string;
  email: string;
  emailPrivat: string;
  phone: string;
  born: string;
  address: UserAddressType;
  isActive: boolean;
  isAdmin: boolean;
  // employmentData?: EmploymentDataType[];
  assignedWorkingContractConditionsId: string[];
  locationId: string[];
};

export interface BaseAddressType {
  id: string;
  street?: string;
  houseNumber?: string;
  addressSuffix?: string;
  postalCode?: string;
  city?: string;
  region?: string;
  country?: string;
}

export type WorkingTimeModelType = {
  id: string;
  workingTimeModelName: string;
  description: string;
  workingTimeModelIsActive: boolean;
  workingTimeModelDays: WorkingTimeModelDayType[];
};

export type WorkingTimeModelList = WorkingTimeModelType[];

export type Weekday =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export type WorkingTimeModelDayType = {
  weekday: Weekday;
  dayCatagory: string | null;
  workingTimeModelDayActivityEntries: WorkingTimeModelDayActivityEntry[];
};

export type WorkingTimeModelDayActivityEntry = {
  id: string;
  workingTimeModelType: 'fixed' | 'flexible';
  requestedActivityClockStartTime: string;
  requestedActivityClockEndTime: string;
  requestedActivityDuration: string;
  activityTypeId: string;
};

export type StatusEntry = {
  id: number;
  date: string | null;
  activities: WorkingTimeModelDayActivityEntry[];
  type: string;
};

export type ExpandedState = Record<string, boolean>;
// {
//   [key: string]: boolean;
// };

export type IconDataProps = {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  iconClasses?: {
    strokeColor: string;
    fillColor: string;
    size?: number;
    strokeWidth?: number;
    className?: string;
  };
};

export type TextLabelProps = {
  text: string[];
  textClasses?: string[];
};

export type IconTextLabelProps = {
  iconData?: IconDataProps;
  textData?: TextLabelProps;
  className?: string;
};

export type WorkingContractConditionsDataType = {
  id: string;
  name: string;
  description: string;
  jobTitleId: string;
  isActive: boolean;
  startDate: AWSDateTime;
  endDate: AWSDateTime | null;
  salary: number;
  currency: string;
  paymentFrequency: string;
  contractTypeId: string;
  isTrialPeriod: boolean;
  trialPeriodEndDate?: AWSDateTime;
  workingHoursPerPeriod: number;
  workingHoursPeriodType: 'day' | 'week' | 'month' | 'year';
  workingTimeModelId?: string;
  maxHoursPerWeek: number;
  maxHoursPerYear: number;
  isStartDate?: boolean;
  workingTimeMode?: 'simple' | 'model';
};

export type ContractTypeDataType = {
  id: string;
  label: string;
  description: string;
  isActive: boolean;
};

export type StatusOptionsType = {
  id: string;
  label: string;
  variant: ChipProps['variant'];
};

export type ContractsOverviewType = {
  id: string;
  name: string;
  startDate: AWSDateTime;
  isActive: boolean;
};

export type JobTitleDataType = {
  id: string;
  label: string;
  isActive: boolean;
};
