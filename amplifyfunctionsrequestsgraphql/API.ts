/* tslint:disable */
/* eslint-disable */
//  This file was automatically generated and should not be edited.

export type CognitoUser = {
  __typename: "CognitoUser",
  createDate: string,
  customUsername: string,
  email: string,
  emailVerified: boolean,
  enabled: boolean,
  fax: string,
  firstName: string,
  group: string,
  groups:  Array<CognitoUserGroup >,
  lastName: string,
  phone: string,
  salutation: string,
  userID: string,
  userSUB: string,
  userStatus: string,
  username: string,
};

export type CognitoUserGroup = {
  __typename: "CognitoUserGroup",
  CreationDate: string,
  Description: string,
  GroupName: string,
  LastModifiedDate: string,
  Precedence: number,
  UserPoolId: string,
};

export type EmploymentType = {
  __typename: "EmploymentType",
  createdAt: string,
  employmentTypeIsActive: boolean,
  employmentTypeLabel: string,
  id: string,
  organisation?: Organisation | null,
  organisationID: string,
  owner?: string | null,
  updatedAt: string,
  workingContracts?: ModelWorkingContractConnection | null,
};

export type Organisation = {
  __typename: "Organisation",
  automaticWorkingTimeApproval: boolean,
  createdAt: string,
  currency: string,
  description?: string | null,
  employmentTypes?: ModelEmploymentTypeConnection | null,
  genderTypes?: ModelGenderTypeConnection | null,
  headquarterLocation?: Location | null,
  headquarterLocationID?: string | null,
  id: string,
  industry: string,
  jobTitleTypes?: ModelJobTitleTypeConnection | null,
  language: string,
  locations?: ModelLocationConnection | null,
  organisationActivityTasks?: ModelOrganisationActivityTaskConnection | null,
  organisationActivityTypes?: ModelOrganisationActivityTypeConnection | null,
  organisationDayCategories?: ModelOrganisationDayCategoryConnection | null,
  organisationName: string,
  owner?: string | null,
  showDayCommentField: boolean,
  timeFormat: TimeFormat,
  timezone: string,
  updatedAt: string,
  users?: ModelUserConnection | null,
  weekConfig: WeekConfig,
  workingTimeModels?: ModelWorkingTimeModelConnection | null,
};

export type ModelEmploymentTypeConnection = {
  __typename: "ModelEmploymentTypeConnection",
  items:  Array<EmploymentType | null >,
  nextToken?: string | null,
};

export type ModelGenderTypeConnection = {
  __typename: "ModelGenderTypeConnection",
  items:  Array<GenderType | null >,
  nextToken?: string | null,
};

export type GenderType = {
  __typename: "GenderType",
  createdAt: string,
  genderTypeIsActive: boolean,
  genderTypeLabel: string,
  id: string,
  organisation?: Organisation | null,
  organisationID: string,
  owner?: string | null,
  updatedAt: string,
  users?: ModelUserConnection | null,
};

export type ModelUserConnection = {
  __typename: "ModelUserConnection",
  items:  Array<User | null >,
  nextToken?: string | null,
};

export type User = {
  __typename: "User",
  address?: Address | null,
  avatar?: S3Resource | null,
  birthday?: string | null,
  cognitoID: string,
  cognitoUser?: CognitoUser | null,
  cognitoUserGroup?: CognitoUserGroup | null,
  createdAt: string,
  emailPrivate?: string | null,
  emailWork: string,
  firstName: string,
  genderType?: GenderType | null,
  genderTypeID?: string | null,
  id: string,
  isUserActive: boolean,
  lastActive: number,
  lastName: string,
  locations?: ModelLocationUserConnection | null,
  organisation?: Organisation | null,
  organisationID: string,
  owner?: string | null,
  phoneNumber?: string | null,
  timeFormat?: TimeFormat | null,
  updatedAt: string,
  userSettings?: UserSettings | null,
  username: string,
  workingContracts?: ModelWorkingContractConnection | null,
};

export type Address = {
  __typename: "Address",
  additionalAddressInfo?: string | null,
  city: string,
  country: string,
  houseNumber: string,
  postalCode: string,
  state?: string | null,
  streetName: string,
};

export type S3Resource = {
  __typename: "S3Resource",
  bucket: string,
  extension: string,
  fromDatabase: boolean,
  isSafeSearch: boolean,
  key: string,
  preview: string,
  processing: boolean,
  region: string,
  s3ResourceID: string,
  safeSearchRequestSuccess: boolean,
  size: number,
  type: string,
  uploadStatus: boolean,
  uploading: boolean,
};

export type ModelLocationUserConnection = {
  __typename: "ModelLocationUserConnection",
  items:  Array<LocationUser | null >,
  nextToken?: string | null,
};

export type LocationUser = {
  __typename: "LocationUser",
  createdAt: string,
  id: string,
  location?: Location | null,
  locationID: string,
  owner?: string | null,
  updatedAt: string,
  user?: User | null,
  userID: string,
};

export type Location = {
  __typename: "Location",
  address?: Address | null,
  automaticWorkingTimeApproval?: boolean | null,
  contactPersonFirstName?: string | null,
  contactPersonLastName?: string | null,
  createdAt: string,
  description?: string | null,
  email?: string | null,
  id: string,
  isHeadquarter?: Organisation | null,
  legalForm?: string | null,
  legalName?: string | null,
  locationActivityTasks?: ModelLocationActivityTaskConnection | null,
  locationActivityTypes?: ModelLocationActivityTypeConnection | null,
  locationDayCategories?: ModelLocationDayCategoryConnection | null,
  locationIsActive: boolean,
  locationName: string,
  managingDirectorFirstName?: string | null,
  managingDirectorLastName?: string | null,
  organisation?: Organisation | null,
  organisationID: string,
  owner?: string | null,
  phoneNumber?: string | null,
  registrationNumber?: string | null,
  showDayCommentField?: boolean | null,
  updatedAt: string,
  users?: ModelLocationUserConnection | null,
  vatID?: string | null,
  website?: string | null,
};

export type ModelLocationActivityTaskConnection = {
  __typename: "ModelLocationActivityTaskConnection",
  items:  Array<LocationActivityTask | null >,
  nextToken?: string | null,
};

export type LocationActivityTask = {
  __typename: "LocationActivityTask",
  activityTaskName: string,
  createdAt: string,
  description?: string | null,
  id: string,
  location?: Location | null,
  locationID: string,
  owner?: string | null,
  timesheetDayActivityEntries?: ModelTimesheetDayActivityEntryConnection | null,
  updatedAt: string,
};

export type ModelTimesheetDayActivityEntryConnection = {
  __typename: "ModelTimesheetDayActivityEntryConnection",
  items:  Array<TimesheetDayActivityEntry | null >,
  nextToken?: string | null,
};

export type TimesheetDayActivityEntry = {
  __typename: "TimesheetDayActivityEntry",
  createdAt: string,
  id: string,
  locationActivityTask?: LocationActivityTask | null,
  locationActivityTaskID: string,
  owner?: string | null,
  recordedActivityClockEndTime?: string | null,
  recordedActivityClockStartTime?: string | null,
  recordedDevice?: DeviceType | null,
  sameActivityOrder: number,
  timesheetDayEntry?: TimesheetDayEntry | null,
  timesheetDayEntryID: string,
  updatedAt: string,
};

export enum DeviceType {
  desktop = "desktop",
  mobile = "mobile",
  other = "other",
  tablet = "tablet",
}


export type TimesheetDayEntry = {
  __typename: "TimesheetDayEntry",
  createdAt: string,
  dayDate: string,
  dayEntryStatus: DayEntryStatus,
  id: string,
  locationDayCategory?: LocationDayCategory | null,
  locationDayCategoryID: string,
  owner?: string | null,
  timesheetDayActivityEntries?: ModelTimesheetDayActivityEntryConnection | null,
  updatedAt: string,
};

export enum DayEntryStatus {
  approved = "approved",
  new = "new",
  pending = "pending",
  rejected = "rejected",
}


export type LocationDayCategory = {
  __typename: "LocationDayCategory",
  createdAt: string,
  dayCategoryBillable: boolean,
  dayCategoryIsActive: boolean,
  dayCategoryLabel: string,
  id: string,
  location?: Location | null,
  locationID: string,
  owner?: string | null,
  timesheetDayEntries?: ModelTimesheetDayEntryConnection | null,
  updatedAt: string,
  workingTimeModelDays?: ModelWorkingTimeModelDayConnection | null,
};

export type ModelTimesheetDayEntryConnection = {
  __typename: "ModelTimesheetDayEntryConnection",
  items:  Array<TimesheetDayEntry | null >,
  nextToken?: string | null,
};

export type ModelWorkingTimeModelDayConnection = {
  __typename: "ModelWorkingTimeModelDayConnection",
  items:  Array<WorkingTimeModelDay | null >,
  nextToken?: string | null,
};

export type WorkingTimeModelDay = {
  __typename: "WorkingTimeModelDay",
  createdAt: string,
  id: string,
  locationDayCategory?: LocationDayCategory | null,
  locationDayCategoryID: string,
  owner?: string | null,
  updatedAt: string,
  weekday: Weekday,
  workingTimeModel?: WorkingTimeModel | null,
  workingTimeModelDayActivityEntries?: ModelWorkingTimeModelDayActivityEntryConnection | null,
  workingTimeModelID: string,
};

export enum Weekday {
  Friday = "Friday",
  Monday = "Monday",
  Saturday = "Saturday",
  Sunday = "Sunday",
  Thursday = "Thursday",
  Tuesday = "Tuesday",
  Wednesday = "Wednesday",
}


export type WorkingTimeModel = {
  __typename: "WorkingTimeModel",
  createdAt: string,
  description?: string | null,
  id: string,
  organisation?: Organisation | null,
  organisationID: string,
  owner?: string | null,
  updatedAt: string,
  workingContracts?: ModelWorkingContractConnection | null,
  workingTimeModelDays?: ModelWorkingTimeModelDayConnection | null,
  workingTimeModelIsActive: boolean,
  workingTimeModelName: string,
};

export type ModelWorkingContractConnection = {
  __typename: "ModelWorkingContractConnection",
  items:  Array<WorkingContract | null >,
  nextToken?: string | null,
};

export type WorkingContract = {
  __typename: "WorkingContract",
  createdAt: string,
  description?: string | null,
  employmentType?: EmploymentType | null,
  employmentTypeID?: string | null,
  hasTrialPeriod: boolean,
  id: string,
  jobTitleType?: JobTitleType | null,
  jobTitleTypeID?: string | null,
  maxWorkingHoursPerWeek?: number | null,
  maxWorkingHoursPerYear?: number | null,
  owner?: string | null,
  salaryAmount?: number | null,
  salaryCurrency?: string | null,
  salaryPaymentFrequency?: SalaryPaymentFrequency | null,
  trialPeriodEndDate?: string | null,
  updatedAt: string,
  user?: User | null,
  userID: string,
  workingContractEndDate?: string | null,
  workingContractName: string,
  workingContractStartDate?: string | null,
  workingContractStatus: WorkingContractStatus,
  workingHoursPerPeriod?: number | null,
  workingHoursPeriodType?: WorkingHoursPeriodType | null,
  workingTimeMode?: WorkingTimeMode | null,
  workingTimeModel?: WorkingTimeModel | null,
  workingTimeModelID?: string | null,
};

export type JobTitleType = {
  __typename: "JobTitleType",
  JobTitleTypeIsActive: boolean,
  JobTitleTypeLabel: string,
  createdAt: string,
  id: string,
  organisation?: Organisation | null,
  organisationID: string,
  owner?: string | null,
  updatedAt: string,
  workingContracts?: ModelWorkingContractConnection | null,
};

export enum SalaryPaymentFrequency {
  daily = "daily",
  hourly = "hourly",
  monthly = "monthly",
  weekly = "weekly",
  yearly = "yearly",
}


export enum WorkingContractStatus {
  active = "active",
  draft = "draft",
  expired = "expired",
  inactive = "inactive",
  terminated = "terminated",
}


export enum WorkingHoursPeriodType {
  daily = "daily",
  hourly = "hourly",
  monthly = "monthly",
  weekly = "weekly",
  yearly = "yearly",
}


export enum WorkingTimeMode {
  hoursOnly = "hoursOnly",
  model = "model",
}


export type ModelWorkingTimeModelDayActivityEntryConnection = {
  __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
  items:  Array<WorkingTimeModelDayActivityEntry | null >,
  nextToken?: string | null,
};

export type WorkingTimeModelDayActivityEntry = {
  __typename: "WorkingTimeModelDayActivityEntry",
  createdAt: string,
  id: string,
  locationActivityType?: LocationActivityType | null,
  locationActivityTypeID: string,
  owner?: string | null,
  requestedActivityClockEndTime?: string | null,
  requestedActivityClockStartTime?: string | null,
  requestedActivityDuration?: string | null,
  updatedAt: string,
  workingTimeModelDay?: WorkingTimeModelDay | null,
  workingTimeModelDayID: string,
  workingTimeModelType: WorkingTimeModelType,
};

export type LocationActivityType = {
  __typename: "LocationActivityType",
  activityTypeBillable: boolean,
  activityTypeIsActive: boolean,
  activityTypeLabel: string,
  createdAt: string,
  id: string,
  location?: Location | null,
  locationID: string,
  owner?: string | null,
  showCommentTextarea: boolean,
  showTaskSelectField: boolean,
  updatedAt: string,
  workingTimeModelDayActivityEntries?: ModelWorkingTimeModelDayActivityEntryConnection | null,
};

export enum WorkingTimeModelType {
  fixed = "fixed",
  flexible = "flexible",
}


export type ModelLocationActivityTypeConnection = {
  __typename: "ModelLocationActivityTypeConnection",
  items:  Array<LocationActivityType | null >,
  nextToken?: string | null,
};

export type ModelLocationDayCategoryConnection = {
  __typename: "ModelLocationDayCategoryConnection",
  items:  Array<LocationDayCategory | null >,
  nextToken?: string | null,
};

export enum TimeFormat {
  TWELVE_HOUR = "TWELVE_HOUR",
  TWENTY_FOUR_HOUR = "TWENTY_FOUR_HOUR",
}


export type UserSettings = {
  __typename: "UserSettings",
  tableSpacing: string,
  tableTheme: string,
};

export type ModelJobTitleTypeConnection = {
  __typename: "ModelJobTitleTypeConnection",
  items:  Array<JobTitleType | null >,
  nextToken?: string | null,
};

export type ModelLocationConnection = {
  __typename: "ModelLocationConnection",
  items:  Array<Location | null >,
  nextToken?: string | null,
};

export type ModelOrganisationActivityTaskConnection = {
  __typename: "ModelOrganisationActivityTaskConnection",
  items:  Array<OrganisationActivityTask | null >,
  nextToken?: string | null,
};

export type OrganisationActivityTask = {
  __typename: "OrganisationActivityTask",
  activityTaskName: string,
  createdAt: string,
  description?: string | null,
  id: string,
  organisation?: Organisation | null,
  organisationID: string,
  owner?: string | null,
  updatedAt: string,
};

export type ModelOrganisationActivityTypeConnection = {
  __typename: "ModelOrganisationActivityTypeConnection",
  items:  Array<OrganisationActivityType | null >,
  nextToken?: string | null,
};

export type OrganisationActivityType = {
  __typename: "OrganisationActivityType",
  activityTypeBillable: boolean,
  activityTypeIsActive: boolean,
  activityTypeLabel: string,
  createdAt: string,
  id: string,
  organisation?: Organisation | null,
  organisationID: string,
  owner?: string | null,
  showCommentTextarea: boolean,
  showTaskSelectField: boolean,
  updatedAt: string,
};

export type ModelOrganisationDayCategoryConnection = {
  __typename: "ModelOrganisationDayCategoryConnection",
  items:  Array<OrganisationDayCategory | null >,
  nextToken?: string | null,
};

export type OrganisationDayCategory = {
  __typename: "OrganisationDayCategory",
  createdAt: string,
  dayCategoryBillable: boolean,
  dayCategoryIsActive: boolean,
  dayCategoryLabel: string,
  id: string,
  organisation?: Organisation | null,
  organisationID: string,
  owner?: string | null,
  updatedAt: string,
};

export enum WeekConfig {
  day = "day",
  week = "week",
}


export type ModelWorkingTimeModelConnection = {
  __typename: "ModelWorkingTimeModelConnection",
  items:  Array<WorkingTimeModel | null >,
  nextToken?: string | null,
};

export type ModelEmploymentTypeFilterInput = {
  and?: Array< ModelEmploymentTypeFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  employmentTypeIsActive?: ModelBooleanInput | null,
  employmentTypeLabel?: ModelStringInput | null,
  id?: ModelIDInput | null,
  not?: ModelEmploymentTypeFilterInput | null,
  or?: Array< ModelEmploymentTypeFilterInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelStringInput = {
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  beginsWith?: string | null,
  between?: Array< string | null > | null,
  contains?: string | null,
  eq?: string | null,
  ge?: string | null,
  gt?: string | null,
  le?: string | null,
  lt?: string | null,
  ne?: string | null,
  notContains?: string | null,
  size?: ModelSizeInput | null,
};

export enum ModelAttributeTypes {
  _null = "_null",
  binary = "binary",
  binarySet = "binarySet",
  bool = "bool",
  list = "list",
  map = "map",
  number = "number",
  numberSet = "numberSet",
  string = "string",
  stringSet = "stringSet",
}


export type ModelSizeInput = {
  between?: Array< number | null > | null,
  eq?: number | null,
  ge?: number | null,
  gt?: number | null,
  le?: number | null,
  lt?: number | null,
  ne?: number | null,
};

export type ModelBooleanInput = {
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  eq?: boolean | null,
  ne?: boolean | null,
};

export type ModelIDInput = {
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  beginsWith?: string | null,
  between?: Array< string | null > | null,
  contains?: string | null,
  eq?: string | null,
  ge?: string | null,
  gt?: string | null,
  le?: string | null,
  lt?: string | null,
  ne?: string | null,
  notContains?: string | null,
  size?: ModelSizeInput | null,
};

export type ModelGenderTypeFilterInput = {
  and?: Array< ModelGenderTypeFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  genderTypeIsActive?: ModelBooleanInput | null,
  genderTypeLabel?: ModelStringInput | null,
  id?: ModelIDInput | null,
  not?: ModelGenderTypeFilterInput | null,
  or?: Array< ModelGenderTypeFilterInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelJobTitleTypeFilterInput = {
  JobTitleTypeIsActive?: ModelBooleanInput | null,
  JobTitleTypeLabel?: ModelStringInput | null,
  and?: Array< ModelJobTitleTypeFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  not?: ModelJobTitleTypeFilterInput | null,
  or?: Array< ModelJobTitleTypeFilterInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelLocationActivityTaskFilterInput = {
  activityTaskName?: ModelStringInput | null,
  and?: Array< ModelLocationActivityTaskFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  description?: ModelStringInput | null,
  id?: ModelIDInput | null,
  locationID?: ModelIDInput | null,
  not?: ModelLocationActivityTaskFilterInput | null,
  or?: Array< ModelLocationActivityTaskFilterInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelLocationActivityTypeFilterInput = {
  activityTypeBillable?: ModelBooleanInput | null,
  activityTypeIsActive?: ModelBooleanInput | null,
  activityTypeLabel?: ModelStringInput | null,
  and?: Array< ModelLocationActivityTypeFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  locationID?: ModelIDInput | null,
  not?: ModelLocationActivityTypeFilterInput | null,
  or?: Array< ModelLocationActivityTypeFilterInput | null > | null,
  owner?: ModelStringInput | null,
  showCommentTextarea?: ModelBooleanInput | null,
  showTaskSelectField?: ModelBooleanInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelLocationDayCategoryFilterInput = {
  and?: Array< ModelLocationDayCategoryFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  dayCategoryBillable?: ModelBooleanInput | null,
  dayCategoryIsActive?: ModelBooleanInput | null,
  dayCategoryLabel?: ModelStringInput | null,
  id?: ModelIDInput | null,
  locationID?: ModelIDInput | null,
  not?: ModelLocationDayCategoryFilterInput | null,
  or?: Array< ModelLocationDayCategoryFilterInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelLocationUserFilterInput = {
  and?: Array< ModelLocationUserFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  locationID?: ModelIDInput | null,
  not?: ModelLocationUserFilterInput | null,
  or?: Array< ModelLocationUserFilterInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  userID?: ModelIDInput | null,
};

export type ModelLocationFilterInput = {
  and?: Array< ModelLocationFilterInput | null > | null,
  automaticWorkingTimeApproval?: ModelBooleanInput | null,
  contactPersonFirstName?: ModelStringInput | null,
  contactPersonLastName?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  description?: ModelStringInput | null,
  email?: ModelStringInput | null,
  id?: ModelIDInput | null,
  legalForm?: ModelStringInput | null,
  legalName?: ModelStringInput | null,
  locationIsActive?: ModelBooleanInput | null,
  locationName?: ModelStringInput | null,
  managingDirectorFirstName?: ModelStringInput | null,
  managingDirectorLastName?: ModelStringInput | null,
  not?: ModelLocationFilterInput | null,
  or?: Array< ModelLocationFilterInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  phoneNumber?: ModelStringInput | null,
  registrationNumber?: ModelStringInput | null,
  showDayCommentField?: ModelBooleanInput | null,
  updatedAt?: ModelStringInput | null,
  vatID?: ModelStringInput | null,
  website?: ModelStringInput | null,
};

export type ModelOrganisationActivityTaskFilterInput = {
  activityTaskName?: ModelStringInput | null,
  and?: Array< ModelOrganisationActivityTaskFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  description?: ModelStringInput | null,
  id?: ModelIDInput | null,
  not?: ModelOrganisationActivityTaskFilterInput | null,
  or?: Array< ModelOrganisationActivityTaskFilterInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelOrganisationActivityTypeFilterInput = {
  activityTypeBillable?: ModelBooleanInput | null,
  activityTypeIsActive?: ModelBooleanInput | null,
  activityTypeLabel?: ModelStringInput | null,
  and?: Array< ModelOrganisationActivityTypeFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  not?: ModelOrganisationActivityTypeFilterInput | null,
  or?: Array< ModelOrganisationActivityTypeFilterInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  showCommentTextarea?: ModelBooleanInput | null,
  showTaskSelectField?: ModelBooleanInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelOrganisationDayCategoryFilterInput = {
  and?: Array< ModelOrganisationDayCategoryFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  dayCategoryBillable?: ModelBooleanInput | null,
  dayCategoryIsActive?: ModelBooleanInput | null,
  dayCategoryLabel?: ModelStringInput | null,
  id?: ModelIDInput | null,
  not?: ModelOrganisationDayCategoryFilterInput | null,
  or?: Array< ModelOrganisationDayCategoryFilterInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelOrganisationFilterInput = {
  and?: Array< ModelOrganisationFilterInput | null > | null,
  automaticWorkingTimeApproval?: ModelBooleanInput | null,
  createdAt?: ModelStringInput | null,
  currency?: ModelStringInput | null,
  description?: ModelStringInput | null,
  headquarterLocationID?: ModelIDInput | null,
  id?: ModelIDInput | null,
  industry?: ModelStringInput | null,
  language?: ModelStringInput | null,
  not?: ModelOrganisationFilterInput | null,
  or?: Array< ModelOrganisationFilterInput | null > | null,
  organisationName?: ModelStringInput | null,
  owner?: ModelStringInput | null,
  showDayCommentField?: ModelBooleanInput | null,
  timeFormat?: ModelTimeFormatInput | null,
  timezone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  weekConfig?: ModelWeekConfigInput | null,
};

export type ModelTimeFormatInput = {
  eq?: TimeFormat | null,
  ne?: TimeFormat | null,
};

export type ModelWeekConfigInput = {
  eq?: WeekConfig | null,
  ne?: WeekConfig | null,
};

export type ModelOrganisationConnection = {
  __typename: "ModelOrganisationConnection",
  items:  Array<Organisation | null >,
  nextToken?: string | null,
};

export type ModelTimesheetDayActivityEntryFilterInput = {
  and?: Array< ModelTimesheetDayActivityEntryFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  locationActivityTaskID?: ModelIDInput | null,
  not?: ModelTimesheetDayActivityEntryFilterInput | null,
  or?: Array< ModelTimesheetDayActivityEntryFilterInput | null > | null,
  owner?: ModelStringInput | null,
  recordedActivityClockEndTime?: ModelStringInput | null,
  recordedActivityClockStartTime?: ModelStringInput | null,
  recordedDevice?: ModelDeviceTypeInput | null,
  sameActivityOrder?: ModelIntInput | null,
  timesheetDayEntryID?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelDeviceTypeInput = {
  eq?: DeviceType | null,
  ne?: DeviceType | null,
};

export type ModelIntInput = {
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  between?: Array< number | null > | null,
  eq?: number | null,
  ge?: number | null,
  gt?: number | null,
  le?: number | null,
  lt?: number | null,
  ne?: number | null,
};

export type ModelTimesheetDayEntryFilterInput = {
  and?: Array< ModelTimesheetDayEntryFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  dayDate?: ModelStringInput | null,
  dayEntryStatus?: ModelDayEntryStatusInput | null,
  id?: ModelIDInput | null,
  locationDayCategoryID?: ModelIDInput | null,
  not?: ModelTimesheetDayEntryFilterInput | null,
  or?: Array< ModelTimesheetDayEntryFilterInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelDayEntryStatusInput = {
  eq?: DayEntryStatus | null,
  ne?: DayEntryStatus | null,
};

export type ModelUserFilterInput = {
  and?: Array< ModelUserFilterInput | null > | null,
  birthday?: ModelStringInput | null,
  cognitoID?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  emailPrivate?: ModelStringInput | null,
  emailWork?: ModelStringInput | null,
  firstName?: ModelStringInput | null,
  genderTypeID?: ModelIDInput | null,
  id?: ModelIDInput | null,
  isUserActive?: ModelBooleanInput | null,
  lastActive?: ModelIntInput | null,
  lastName?: ModelStringInput | null,
  not?: ModelUserFilterInput | null,
  or?: Array< ModelUserFilterInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  phoneNumber?: ModelStringInput | null,
  timeFormat?: ModelTimeFormatInput | null,
  updatedAt?: ModelStringInput | null,
  username?: ModelStringInput | null,
};

export type ModelWorkingContractFilterInput = {
  and?: Array< ModelWorkingContractFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  description?: ModelStringInput | null,
  employmentTypeID?: ModelIDInput | null,
  hasTrialPeriod?: ModelBooleanInput | null,
  id?: ModelIDInput | null,
  jobTitleTypeID?: ModelIDInput | null,
  maxWorkingHoursPerWeek?: ModelIntInput | null,
  maxWorkingHoursPerYear?: ModelIntInput | null,
  not?: ModelWorkingContractFilterInput | null,
  or?: Array< ModelWorkingContractFilterInput | null > | null,
  owner?: ModelStringInput | null,
  salaryAmount?: ModelIntInput | null,
  salaryCurrency?: ModelStringInput | null,
  salaryPaymentFrequency?: ModelSalaryPaymentFrequencyInput | null,
  trialPeriodEndDate?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  userID?: ModelIDInput | null,
  workingContractEndDate?: ModelStringInput | null,
  workingContractName?: ModelStringInput | null,
  workingContractStartDate?: ModelStringInput | null,
  workingContractStatus?: ModelWorkingContractStatusInput | null,
  workingHoursPerPeriod?: ModelIntInput | null,
  workingHoursPeriodType?: ModelWorkingHoursPeriodTypeInput | null,
  workingTimeMode?: ModelWorkingTimeModeInput | null,
  workingTimeModelID?: ModelIDInput | null,
};

export type ModelSalaryPaymentFrequencyInput = {
  eq?: SalaryPaymentFrequency | null,
  ne?: SalaryPaymentFrequency | null,
};

export type ModelWorkingContractStatusInput = {
  eq?: WorkingContractStatus | null,
  ne?: WorkingContractStatus | null,
};

export type ModelWorkingHoursPeriodTypeInput = {
  eq?: WorkingHoursPeriodType | null,
  ne?: WorkingHoursPeriodType | null,
};

export type ModelWorkingTimeModeInput = {
  eq?: WorkingTimeMode | null,
  ne?: WorkingTimeMode | null,
};

export type ModelWorkingTimeModelDayActivityEntryFilterInput = {
  and?: Array< ModelWorkingTimeModelDayActivityEntryFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  locationActivityTypeID?: ModelIDInput | null,
  not?: ModelWorkingTimeModelDayActivityEntryFilterInput | null,
  or?: Array< ModelWorkingTimeModelDayActivityEntryFilterInput | null > | null,
  owner?: ModelStringInput | null,
  requestedActivityClockEndTime?: ModelStringInput | null,
  requestedActivityClockStartTime?: ModelStringInput | null,
  requestedActivityDuration?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  workingTimeModelDayID?: ModelIDInput | null,
  workingTimeModelType?: ModelWorkingTimeModelTypeInput | null,
};

export type ModelWorkingTimeModelTypeInput = {
  eq?: WorkingTimeModelType | null,
  ne?: WorkingTimeModelType | null,
};

export type ModelWorkingTimeModelDayFilterInput = {
  and?: Array< ModelWorkingTimeModelDayFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  id?: ModelIDInput | null,
  locationDayCategoryID?: ModelIDInput | null,
  not?: ModelWorkingTimeModelDayFilterInput | null,
  or?: Array< ModelWorkingTimeModelDayFilterInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  weekday?: ModelWeekdayInput | null,
  workingTimeModelID?: ModelIDInput | null,
};

export type ModelWeekdayInput = {
  eq?: Weekday | null,
  ne?: Weekday | null,
};

export type ModelWorkingTimeModelFilterInput = {
  and?: Array< ModelWorkingTimeModelFilterInput | null > | null,
  createdAt?: ModelStringInput | null,
  description?: ModelStringInput | null,
  id?: ModelIDInput | null,
  not?: ModelWorkingTimeModelFilterInput | null,
  or?: Array< ModelWorkingTimeModelFilterInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  workingTimeModelIsActive?: ModelBooleanInput | null,
  workingTimeModelName?: ModelStringInput | null,
};

export type ModelEmploymentTypeConditionInput = {
  and?: Array< ModelEmploymentTypeConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  employmentTypeIsActive?: ModelBooleanInput | null,
  employmentTypeLabel?: ModelStringInput | null,
  not?: ModelEmploymentTypeConditionInput | null,
  or?: Array< ModelEmploymentTypeConditionInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateEmploymentTypeInput = {
  employmentTypeIsActive: boolean,
  employmentTypeLabel: string,
  id?: string | null,
  organisationID: string,
};

export type ModelGenderTypeConditionInput = {
  and?: Array< ModelGenderTypeConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  genderTypeIsActive?: ModelBooleanInput | null,
  genderTypeLabel?: ModelStringInput | null,
  not?: ModelGenderTypeConditionInput | null,
  or?: Array< ModelGenderTypeConditionInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateGenderTypeInput = {
  genderTypeIsActive: boolean,
  genderTypeLabel: string,
  id?: string | null,
  organisationID: string,
};

export type ModelJobTitleTypeConditionInput = {
  JobTitleTypeIsActive?: ModelBooleanInput | null,
  JobTitleTypeLabel?: ModelStringInput | null,
  and?: Array< ModelJobTitleTypeConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  not?: ModelJobTitleTypeConditionInput | null,
  or?: Array< ModelJobTitleTypeConditionInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateJobTitleTypeInput = {
  JobTitleTypeIsActive: boolean,
  JobTitleTypeLabel: string,
  id?: string | null,
  organisationID: string,
};

export type ModelLocationConditionInput = {
  and?: Array< ModelLocationConditionInput | null > | null,
  automaticWorkingTimeApproval?: ModelBooleanInput | null,
  contactPersonFirstName?: ModelStringInput | null,
  contactPersonLastName?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  description?: ModelStringInput | null,
  email?: ModelStringInput | null,
  legalForm?: ModelStringInput | null,
  legalName?: ModelStringInput | null,
  locationIsActive?: ModelBooleanInput | null,
  locationName?: ModelStringInput | null,
  managingDirectorFirstName?: ModelStringInput | null,
  managingDirectorLastName?: ModelStringInput | null,
  not?: ModelLocationConditionInput | null,
  or?: Array< ModelLocationConditionInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  phoneNumber?: ModelStringInput | null,
  registrationNumber?: ModelStringInput | null,
  showDayCommentField?: ModelBooleanInput | null,
  updatedAt?: ModelStringInput | null,
  vatID?: ModelStringInput | null,
  website?: ModelStringInput | null,
};

export type CreateLocationInput = {
  address?: AddressInput | null,
  automaticWorkingTimeApproval?: boolean | null,
  contactPersonFirstName?: string | null,
  contactPersonLastName?: string | null,
  description?: string | null,
  email?: string | null,
  id?: string | null,
  legalForm?: string | null,
  legalName?: string | null,
  locationIsActive: boolean,
  locationName: string,
  managingDirectorFirstName?: string | null,
  managingDirectorLastName?: string | null,
  organisationID: string,
  phoneNumber?: string | null,
  registrationNumber?: string | null,
  showDayCommentField?: boolean | null,
  vatID?: string | null,
  website?: string | null,
};

export type AddressInput = {
  additionalAddressInfo?: string | null,
  city: string,
  country: string,
  houseNumber: string,
  postalCode: string,
  state?: string | null,
  streetName: string,
};

export type ModelLocationActivityTaskConditionInput = {
  activityTaskName?: ModelStringInput | null,
  and?: Array< ModelLocationActivityTaskConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  description?: ModelStringInput | null,
  locationID?: ModelIDInput | null,
  not?: ModelLocationActivityTaskConditionInput | null,
  or?: Array< ModelLocationActivityTaskConditionInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateLocationActivityTaskInput = {
  activityTaskName: string,
  description?: string | null,
  id?: string | null,
  locationID: string,
};

export type ModelLocationActivityTypeConditionInput = {
  activityTypeBillable?: ModelBooleanInput | null,
  activityTypeIsActive?: ModelBooleanInput | null,
  activityTypeLabel?: ModelStringInput | null,
  and?: Array< ModelLocationActivityTypeConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  locationID?: ModelIDInput | null,
  not?: ModelLocationActivityTypeConditionInput | null,
  or?: Array< ModelLocationActivityTypeConditionInput | null > | null,
  owner?: ModelStringInput | null,
  showCommentTextarea?: ModelBooleanInput | null,
  showTaskSelectField?: ModelBooleanInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateLocationActivityTypeInput = {
  activityTypeBillable: boolean,
  activityTypeIsActive: boolean,
  activityTypeLabel: string,
  id?: string | null,
  locationID: string,
  showCommentTextarea: boolean,
  showTaskSelectField: boolean,
};

export type ModelLocationDayCategoryConditionInput = {
  and?: Array< ModelLocationDayCategoryConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  dayCategoryBillable?: ModelBooleanInput | null,
  dayCategoryIsActive?: ModelBooleanInput | null,
  dayCategoryLabel?: ModelStringInput | null,
  locationID?: ModelIDInput | null,
  not?: ModelLocationDayCategoryConditionInput | null,
  or?: Array< ModelLocationDayCategoryConditionInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateLocationDayCategoryInput = {
  dayCategoryBillable: boolean,
  dayCategoryIsActive: boolean,
  dayCategoryLabel: string,
  id?: string | null,
  locationID: string,
};

export type ModelLocationUserConditionInput = {
  and?: Array< ModelLocationUserConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  locationID?: ModelIDInput | null,
  not?: ModelLocationUserConditionInput | null,
  or?: Array< ModelLocationUserConditionInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  userID?: ModelIDInput | null,
};

export type CreateLocationUserInput = {
  id?: string | null,
  locationID: string,
  userID: string,
};

export type ModelOrganisationConditionInput = {
  and?: Array< ModelOrganisationConditionInput | null > | null,
  automaticWorkingTimeApproval?: ModelBooleanInput | null,
  createdAt?: ModelStringInput | null,
  currency?: ModelStringInput | null,
  description?: ModelStringInput | null,
  headquarterLocationID?: ModelIDInput | null,
  industry?: ModelStringInput | null,
  language?: ModelStringInput | null,
  not?: ModelOrganisationConditionInput | null,
  or?: Array< ModelOrganisationConditionInput | null > | null,
  organisationName?: ModelStringInput | null,
  owner?: ModelStringInput | null,
  showDayCommentField?: ModelBooleanInput | null,
  timeFormat?: ModelTimeFormatInput | null,
  timezone?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  weekConfig?: ModelWeekConfigInput | null,
};

export type CreateOrganisationInput = {
  automaticWorkingTimeApproval: boolean,
  currency: string,
  description?: string | null,
  headquarterLocationID?: string | null,
  id?: string | null,
  industry: string,
  language: string,
  organisationName: string,
  showDayCommentField: boolean,
  timeFormat: TimeFormat,
  timezone: string,
  weekConfig: WeekConfig,
};

export type ModelOrganisationActivityTaskConditionInput = {
  activityTaskName?: ModelStringInput | null,
  and?: Array< ModelOrganisationActivityTaskConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  description?: ModelStringInput | null,
  not?: ModelOrganisationActivityTaskConditionInput | null,
  or?: Array< ModelOrganisationActivityTaskConditionInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateOrganisationActivityTaskInput = {
  activityTaskName: string,
  description?: string | null,
  id?: string | null,
  organisationID: string,
};

export type ModelOrganisationActivityTypeConditionInput = {
  activityTypeBillable?: ModelBooleanInput | null,
  activityTypeIsActive?: ModelBooleanInput | null,
  activityTypeLabel?: ModelStringInput | null,
  and?: Array< ModelOrganisationActivityTypeConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  not?: ModelOrganisationActivityTypeConditionInput | null,
  or?: Array< ModelOrganisationActivityTypeConditionInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  showCommentTextarea?: ModelBooleanInput | null,
  showTaskSelectField?: ModelBooleanInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateOrganisationActivityTypeInput = {
  activityTypeBillable: boolean,
  activityTypeIsActive: boolean,
  activityTypeLabel: string,
  id?: string | null,
  organisationID: string,
  showCommentTextarea: boolean,
  showTaskSelectField: boolean,
};

export type ModelOrganisationDayCategoryConditionInput = {
  and?: Array< ModelOrganisationDayCategoryConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  dayCategoryBillable?: ModelBooleanInput | null,
  dayCategoryIsActive?: ModelBooleanInput | null,
  dayCategoryLabel?: ModelStringInput | null,
  not?: ModelOrganisationDayCategoryConditionInput | null,
  or?: Array< ModelOrganisationDayCategoryConditionInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateOrganisationDayCategoryInput = {
  dayCategoryBillable: boolean,
  dayCategoryIsActive: boolean,
  dayCategoryLabel: string,
  id?: string | null,
  organisationID: string,
};

export type ModelTimesheetDayActivityEntryConditionInput = {
  and?: Array< ModelTimesheetDayActivityEntryConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  locationActivityTaskID?: ModelIDInput | null,
  not?: ModelTimesheetDayActivityEntryConditionInput | null,
  or?: Array< ModelTimesheetDayActivityEntryConditionInput | null > | null,
  owner?: ModelStringInput | null,
  recordedActivityClockEndTime?: ModelStringInput | null,
  recordedActivityClockStartTime?: ModelStringInput | null,
  recordedDevice?: ModelDeviceTypeInput | null,
  sameActivityOrder?: ModelIntInput | null,
  timesheetDayEntryID?: ModelIDInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateTimesheetDayActivityEntryInput = {
  id?: string | null,
  locationActivityTaskID: string,
  recordedActivityClockEndTime?: string | null,
  recordedActivityClockStartTime?: string | null,
  recordedDevice?: DeviceType | null,
  sameActivityOrder: number,
  timesheetDayEntryID: string,
};

export type ModelTimesheetDayEntryConditionInput = {
  and?: Array< ModelTimesheetDayEntryConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  dayDate?: ModelStringInput | null,
  dayEntryStatus?: ModelDayEntryStatusInput | null,
  locationDayCategoryID?: ModelIDInput | null,
  not?: ModelTimesheetDayEntryConditionInput | null,
  or?: Array< ModelTimesheetDayEntryConditionInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CreateTimesheetDayEntryInput = {
  dayDate: string,
  dayEntryStatus: DayEntryStatus,
  id?: string | null,
  locationDayCategoryID: string,
};

export type ModelUserConditionInput = {
  and?: Array< ModelUserConditionInput | null > | null,
  birthday?: ModelStringInput | null,
  cognitoID?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  emailPrivate?: ModelStringInput | null,
  emailWork?: ModelStringInput | null,
  firstName?: ModelStringInput | null,
  genderTypeID?: ModelIDInput | null,
  isUserActive?: ModelBooleanInput | null,
  lastActive?: ModelIntInput | null,
  lastName?: ModelStringInput | null,
  not?: ModelUserConditionInput | null,
  or?: Array< ModelUserConditionInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  phoneNumber?: ModelStringInput | null,
  timeFormat?: ModelTimeFormatInput | null,
  updatedAt?: ModelStringInput | null,
  username?: ModelStringInput | null,
};

export type CreateUserInput = {
  address?: AddressInput | null,
  avatar?: S3ResourceInput | null,
  birthday?: string | null,
  cognitoID: string,
  cognitoUser?: CognitoUserInput | null,
  cognitoUserGroup?: CognitoUserGroupInput | null,
  emailPrivate?: string | null,
  emailWork: string,
  firstName: string,
  genderTypeID?: string | null,
  id?: string | null,
  isUserActive: boolean,
  lastActive: number,
  lastName: string,
  organisationID: string,
  phoneNumber?: string | null,
  timeFormat?: TimeFormat | null,
  userSettings?: UserSettingsInput | null,
  username: string,
};

export type S3ResourceInput = {
  bucket: string,
  extension: string,
  fromDatabase: boolean,
  isSafeSearch: boolean,
  key: string,
  preview: string,
  processing: boolean,
  region: string,
  s3ResourceID: string,
  safeSearchRequestSuccess: boolean,
  size: number,
  type: string,
  uploadStatus: boolean,
  uploading: boolean,
};

export type CognitoUserInput = {
  createDate: string,
  customUsername: string,
  email: string,
  emailVerified: boolean,
  enabled: boolean,
  fax: string,
  firstName: string,
  group: string,
  groups: Array< CognitoUserGroupInput >,
  lastName: string,
  phone: string,
  salutation: string,
  userID: string,
  userSUB: string,
  userStatus: string,
  username: string,
};

export type CognitoUserGroupInput = {
  CreationDate: string,
  Description: string,
  GroupName: string,
  LastModifiedDate: string,
  Precedence: number,
  UserPoolId: string,
};

export type UserSettingsInput = {
  tableSpacing: string,
  tableTheme: string,
};

export type ModelWorkingContractConditionInput = {
  and?: Array< ModelWorkingContractConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  description?: ModelStringInput | null,
  employmentTypeID?: ModelIDInput | null,
  hasTrialPeriod?: ModelBooleanInput | null,
  jobTitleTypeID?: ModelIDInput | null,
  maxWorkingHoursPerWeek?: ModelIntInput | null,
  maxWorkingHoursPerYear?: ModelIntInput | null,
  not?: ModelWorkingContractConditionInput | null,
  or?: Array< ModelWorkingContractConditionInput | null > | null,
  owner?: ModelStringInput | null,
  salaryAmount?: ModelIntInput | null,
  salaryCurrency?: ModelStringInput | null,
  salaryPaymentFrequency?: ModelSalaryPaymentFrequencyInput | null,
  trialPeriodEndDate?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  userID?: ModelIDInput | null,
  workingContractEndDate?: ModelStringInput | null,
  workingContractName?: ModelStringInput | null,
  workingContractStartDate?: ModelStringInput | null,
  workingContractStatus?: ModelWorkingContractStatusInput | null,
  workingHoursPerPeriod?: ModelIntInput | null,
  workingHoursPeriodType?: ModelWorkingHoursPeriodTypeInput | null,
  workingTimeMode?: ModelWorkingTimeModeInput | null,
  workingTimeModelID?: ModelIDInput | null,
};

export type CreateWorkingContractInput = {
  description?: string | null,
  employmentTypeID?: string | null,
  hasTrialPeriod: boolean,
  id?: string | null,
  jobTitleTypeID?: string | null,
  maxWorkingHoursPerWeek?: number | null,
  maxWorkingHoursPerYear?: number | null,
  salaryAmount?: number | null,
  salaryCurrency?: string | null,
  salaryPaymentFrequency?: SalaryPaymentFrequency | null,
  trialPeriodEndDate?: string | null,
  userID: string,
  workingContractEndDate?: string | null,
  workingContractName: string,
  workingContractStartDate?: string | null,
  workingContractStatus: WorkingContractStatus,
  workingHoursPerPeriod?: number | null,
  workingHoursPeriodType?: WorkingHoursPeriodType | null,
  workingTimeMode?: WorkingTimeMode | null,
  workingTimeModelID?: string | null,
};

export type ModelWorkingTimeModelConditionInput = {
  and?: Array< ModelWorkingTimeModelConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  description?: ModelStringInput | null,
  not?: ModelWorkingTimeModelConditionInput | null,
  or?: Array< ModelWorkingTimeModelConditionInput | null > | null,
  organisationID?: ModelIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  workingTimeModelIsActive?: ModelBooleanInput | null,
  workingTimeModelName?: ModelStringInput | null,
};

export type CreateWorkingTimeModelInput = {
  description?: string | null,
  id?: string | null,
  organisationID: string,
  workingTimeModelIsActive: boolean,
  workingTimeModelName: string,
};

export type ModelWorkingTimeModelDayConditionInput = {
  and?: Array< ModelWorkingTimeModelDayConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  locationDayCategoryID?: ModelIDInput | null,
  not?: ModelWorkingTimeModelDayConditionInput | null,
  or?: Array< ModelWorkingTimeModelDayConditionInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  weekday?: ModelWeekdayInput | null,
  workingTimeModelID?: ModelIDInput | null,
};

export type CreateWorkingTimeModelDayInput = {
  id?: string | null,
  locationDayCategoryID: string,
  weekday: Weekday,
  workingTimeModelID: string,
};

export type ModelWorkingTimeModelDayActivityEntryConditionInput = {
  and?: Array< ModelWorkingTimeModelDayActivityEntryConditionInput | null > | null,
  createdAt?: ModelStringInput | null,
  locationActivityTypeID?: ModelIDInput | null,
  not?: ModelWorkingTimeModelDayActivityEntryConditionInput | null,
  or?: Array< ModelWorkingTimeModelDayActivityEntryConditionInput | null > | null,
  owner?: ModelStringInput | null,
  requestedActivityClockEndTime?: ModelStringInput | null,
  requestedActivityClockStartTime?: ModelStringInput | null,
  requestedActivityDuration?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  workingTimeModelDayID?: ModelIDInput | null,
  workingTimeModelType?: ModelWorkingTimeModelTypeInput | null,
};

export type CreateWorkingTimeModelDayActivityEntryInput = {
  id?: string | null,
  locationActivityTypeID: string,
  requestedActivityClockEndTime?: string | null,
  requestedActivityClockStartTime?: string | null,
  requestedActivityDuration?: string | null,
  workingTimeModelDayID: string,
  workingTimeModelType: WorkingTimeModelType,
};

export type DeleteEmploymentTypeInput = {
  id: string,
};

export type DeleteGenderTypeInput = {
  id: string,
};

export type DeleteJobTitleTypeInput = {
  id: string,
};

export type DeleteLocationInput = {
  id: string,
};

export type DeleteLocationActivityTaskInput = {
  id: string,
};

export type DeleteLocationActivityTypeInput = {
  id: string,
};

export type DeleteLocationDayCategoryInput = {
  id: string,
};

export type DeleteLocationUserInput = {
  id: string,
};

export type DeleteOrganisationInput = {
  id: string,
};

export type DeleteOrganisationActivityTaskInput = {
  id: string,
};

export type DeleteOrganisationActivityTypeInput = {
  id: string,
};

export type DeleteOrganisationDayCategoryInput = {
  id: string,
};

export type DeleteTimesheetDayActivityEntryInput = {
  id: string,
};

export type DeleteTimesheetDayEntryInput = {
  id: string,
};

export type DeleteUserInput = {
  id: string,
};

export type DeleteWorkingContractInput = {
  id: string,
};

export type DeleteWorkingTimeModelInput = {
  id: string,
};

export type DeleteWorkingTimeModelDayInput = {
  id: string,
};

export type DeleteWorkingTimeModelDayActivityEntryInput = {
  id: string,
};

export type UpdateEmploymentTypeInput = {
  employmentTypeIsActive?: boolean | null,
  employmentTypeLabel?: string | null,
  id: string,
  organisationID?: string | null,
};

export type UpdateGenderTypeInput = {
  genderTypeIsActive?: boolean | null,
  genderTypeLabel?: string | null,
  id: string,
  organisationID?: string | null,
};

export type UpdateJobTitleTypeInput = {
  JobTitleTypeIsActive?: boolean | null,
  JobTitleTypeLabel?: string | null,
  id: string,
  organisationID?: string | null,
};

export type UpdateLocationInput = {
  address?: AddressInput | null,
  automaticWorkingTimeApproval?: boolean | null,
  contactPersonFirstName?: string | null,
  contactPersonLastName?: string | null,
  description?: string | null,
  email?: string | null,
  id: string,
  legalForm?: string | null,
  legalName?: string | null,
  locationIsActive?: boolean | null,
  locationName?: string | null,
  managingDirectorFirstName?: string | null,
  managingDirectorLastName?: string | null,
  organisationID?: string | null,
  phoneNumber?: string | null,
  registrationNumber?: string | null,
  showDayCommentField?: boolean | null,
  vatID?: string | null,
  website?: string | null,
};

export type UpdateLocationActivityTaskInput = {
  activityTaskName?: string | null,
  description?: string | null,
  id: string,
  locationID?: string | null,
};

export type UpdateLocationActivityTypeInput = {
  activityTypeBillable?: boolean | null,
  activityTypeIsActive?: boolean | null,
  activityTypeLabel?: string | null,
  id: string,
  locationID?: string | null,
  showCommentTextarea?: boolean | null,
  showTaskSelectField?: boolean | null,
};

export type UpdateLocationDayCategoryInput = {
  dayCategoryBillable?: boolean | null,
  dayCategoryIsActive?: boolean | null,
  dayCategoryLabel?: string | null,
  id: string,
  locationID?: string | null,
};

export type UpdateLocationUserInput = {
  id: string,
  locationID?: string | null,
  userID?: string | null,
};

export type UpdateOrganisationInput = {
  automaticWorkingTimeApproval?: boolean | null,
  currency?: string | null,
  description?: string | null,
  headquarterLocationID?: string | null,
  id: string,
  industry?: string | null,
  language?: string | null,
  organisationName?: string | null,
  showDayCommentField?: boolean | null,
  timeFormat?: TimeFormat | null,
  timezone?: string | null,
  weekConfig?: WeekConfig | null,
};

export type UpdateOrganisationActivityTaskInput = {
  activityTaskName?: string | null,
  description?: string | null,
  id: string,
  organisationID?: string | null,
};

export type UpdateOrganisationActivityTypeInput = {
  activityTypeBillable?: boolean | null,
  activityTypeIsActive?: boolean | null,
  activityTypeLabel?: string | null,
  id: string,
  organisationID?: string | null,
  showCommentTextarea?: boolean | null,
  showTaskSelectField?: boolean | null,
};

export type UpdateOrganisationDayCategoryInput = {
  dayCategoryBillable?: boolean | null,
  dayCategoryIsActive?: boolean | null,
  dayCategoryLabel?: string | null,
  id: string,
  organisationID?: string | null,
};

export type UpdateTimesheetDayActivityEntryInput = {
  id: string,
  locationActivityTaskID?: string | null,
  recordedActivityClockEndTime?: string | null,
  recordedActivityClockStartTime?: string | null,
  recordedDevice?: DeviceType | null,
  sameActivityOrder?: number | null,
  timesheetDayEntryID?: string | null,
};

export type UpdateTimesheetDayEntryInput = {
  dayDate?: string | null,
  dayEntryStatus?: DayEntryStatus | null,
  id: string,
  locationDayCategoryID?: string | null,
};

export type UpdateUserInput = {
  address?: AddressInput | null,
  avatar?: S3ResourceInput | null,
  birthday?: string | null,
  cognitoID?: string | null,
  cognitoUser?: CognitoUserInput | null,
  cognitoUserGroup?: CognitoUserGroupInput | null,
  emailPrivate?: string | null,
  emailWork?: string | null,
  firstName?: string | null,
  genderTypeID?: string | null,
  id: string,
  isUserActive?: boolean | null,
  lastActive?: number | null,
  lastName?: string | null,
  organisationID?: string | null,
  phoneNumber?: string | null,
  timeFormat?: TimeFormat | null,
  userSettings?: UserSettingsInput | null,
  username?: string | null,
};

export type UpdateWorkingContractInput = {
  description?: string | null,
  employmentTypeID?: string | null,
  hasTrialPeriod?: boolean | null,
  id: string,
  jobTitleTypeID?: string | null,
  maxWorkingHoursPerWeek?: number | null,
  maxWorkingHoursPerYear?: number | null,
  salaryAmount?: number | null,
  salaryCurrency?: string | null,
  salaryPaymentFrequency?: SalaryPaymentFrequency | null,
  trialPeriodEndDate?: string | null,
  userID?: string | null,
  workingContractEndDate?: string | null,
  workingContractName?: string | null,
  workingContractStartDate?: string | null,
  workingContractStatus?: WorkingContractStatus | null,
  workingHoursPerPeriod?: number | null,
  workingHoursPeriodType?: WorkingHoursPeriodType | null,
  workingTimeMode?: WorkingTimeMode | null,
  workingTimeModelID?: string | null,
};

export type UpdateWorkingTimeModelInput = {
  description?: string | null,
  id: string,
  organisationID?: string | null,
  workingTimeModelIsActive?: boolean | null,
  workingTimeModelName?: string | null,
};

export type UpdateWorkingTimeModelDayInput = {
  id: string,
  locationDayCategoryID?: string | null,
  weekday?: Weekday | null,
  workingTimeModelID?: string | null,
};

export type UpdateWorkingTimeModelDayActivityEntryInput = {
  id: string,
  locationActivityTypeID?: string | null,
  requestedActivityClockEndTime?: string | null,
  requestedActivityClockStartTime?: string | null,
  requestedActivityDuration?: string | null,
  workingTimeModelDayID?: string | null,
  workingTimeModelType?: WorkingTimeModelType | null,
};

export type ModelSubscriptionEmploymentTypeFilterInput = {
  and?: Array< ModelSubscriptionEmploymentTypeFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  employmentTypeIsActive?: ModelSubscriptionBooleanInput | null,
  employmentTypeLabel?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionEmploymentTypeFilterInput | null > | null,
  organisationID?: ModelSubscriptionIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionStringInput = {
  beginsWith?: string | null,
  between?: Array< string | null > | null,
  contains?: string | null,
  eq?: string | null,
  ge?: string | null,
  gt?: string | null,
  in?: Array< string | null > | null,
  le?: string | null,
  lt?: string | null,
  ne?: string | null,
  notContains?: string | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionBooleanInput = {
  eq?: boolean | null,
  ne?: boolean | null,
};

export type ModelSubscriptionIDInput = {
  beginsWith?: string | null,
  between?: Array< string | null > | null,
  contains?: string | null,
  eq?: string | null,
  ge?: string | null,
  gt?: string | null,
  in?: Array< string | null > | null,
  le?: string | null,
  lt?: string | null,
  ne?: string | null,
  notContains?: string | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionGenderTypeFilterInput = {
  and?: Array< ModelSubscriptionGenderTypeFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  genderTypeIsActive?: ModelSubscriptionBooleanInput | null,
  genderTypeLabel?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionGenderTypeFilterInput | null > | null,
  organisationID?: ModelSubscriptionIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionJobTitleTypeFilterInput = {
  JobTitleTypeIsActive?: ModelSubscriptionBooleanInput | null,
  JobTitleTypeLabel?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionJobTitleTypeFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionJobTitleTypeFilterInput | null > | null,
  organisationID?: ModelSubscriptionIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionLocationFilterInput = {
  and?: Array< ModelSubscriptionLocationFilterInput | null > | null,
  automaticWorkingTimeApproval?: ModelSubscriptionBooleanInput | null,
  contactPersonFirstName?: ModelSubscriptionStringInput | null,
  contactPersonLastName?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  description?: ModelSubscriptionStringInput | null,
  email?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  legalForm?: ModelSubscriptionStringInput | null,
  legalName?: ModelSubscriptionStringInput | null,
  locationIsActive?: ModelSubscriptionBooleanInput | null,
  locationName?: ModelSubscriptionStringInput | null,
  managingDirectorFirstName?: ModelSubscriptionStringInput | null,
  managingDirectorLastName?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionLocationFilterInput | null > | null,
  organisationID?: ModelSubscriptionIDInput | null,
  owner?: ModelStringInput | null,
  phoneNumber?: ModelSubscriptionStringInput | null,
  registrationNumber?: ModelSubscriptionStringInput | null,
  showDayCommentField?: ModelSubscriptionBooleanInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  vatID?: ModelSubscriptionStringInput | null,
  website?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionLocationActivityTaskFilterInput = {
  activityTaskName?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionLocationActivityTaskFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  description?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  locationID?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionLocationActivityTaskFilterInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionLocationActivityTypeFilterInput = {
  activityTypeBillable?: ModelSubscriptionBooleanInput | null,
  activityTypeIsActive?: ModelSubscriptionBooleanInput | null,
  activityTypeLabel?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionLocationActivityTypeFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  locationID?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionLocationActivityTypeFilterInput | null > | null,
  owner?: ModelStringInput | null,
  showCommentTextarea?: ModelSubscriptionBooleanInput | null,
  showTaskSelectField?: ModelSubscriptionBooleanInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionLocationDayCategoryFilterInput = {
  and?: Array< ModelSubscriptionLocationDayCategoryFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  dayCategoryBillable?: ModelSubscriptionBooleanInput | null,
  dayCategoryIsActive?: ModelSubscriptionBooleanInput | null,
  dayCategoryLabel?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  locationID?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionLocationDayCategoryFilterInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionLocationUserFilterInput = {
  and?: Array< ModelSubscriptionLocationUserFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  locationID?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionLocationUserFilterInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  userID?: ModelSubscriptionIDInput | null,
};

export type ModelSubscriptionOrganisationFilterInput = {
  and?: Array< ModelSubscriptionOrganisationFilterInput | null > | null,
  automaticWorkingTimeApproval?: ModelSubscriptionBooleanInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  currency?: ModelSubscriptionStringInput | null,
  description?: ModelSubscriptionStringInput | null,
  headquarterLocationID?: ModelSubscriptionIDInput | null,
  id?: ModelSubscriptionIDInput | null,
  industry?: ModelSubscriptionStringInput | null,
  language?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionOrganisationFilterInput | null > | null,
  organisationName?: ModelSubscriptionStringInput | null,
  owner?: ModelStringInput | null,
  showDayCommentField?: ModelSubscriptionBooleanInput | null,
  timeFormat?: ModelSubscriptionStringInput | null,
  timezone?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  weekConfig?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionOrganisationActivityTaskFilterInput = {
  activityTaskName?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionOrganisationActivityTaskFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  description?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionOrganisationActivityTaskFilterInput | null > | null,
  organisationID?: ModelSubscriptionIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionOrganisationActivityTypeFilterInput = {
  activityTypeBillable?: ModelSubscriptionBooleanInput | null,
  activityTypeIsActive?: ModelSubscriptionBooleanInput | null,
  activityTypeLabel?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionOrganisationActivityTypeFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionOrganisationActivityTypeFilterInput | null > | null,
  organisationID?: ModelSubscriptionIDInput | null,
  owner?: ModelStringInput | null,
  showCommentTextarea?: ModelSubscriptionBooleanInput | null,
  showTaskSelectField?: ModelSubscriptionBooleanInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionOrganisationDayCategoryFilterInput = {
  and?: Array< ModelSubscriptionOrganisationDayCategoryFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  dayCategoryBillable?: ModelSubscriptionBooleanInput | null,
  dayCategoryIsActive?: ModelSubscriptionBooleanInput | null,
  dayCategoryLabel?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionOrganisationDayCategoryFilterInput | null > | null,
  organisationID?: ModelSubscriptionIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionTimesheetDayActivityEntryFilterInput = {
  and?: Array< ModelSubscriptionTimesheetDayActivityEntryFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  locationActivityTaskID?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionTimesheetDayActivityEntryFilterInput | null > | null,
  owner?: ModelStringInput | null,
  recordedActivityClockEndTime?: ModelSubscriptionStringInput | null,
  recordedActivityClockStartTime?: ModelSubscriptionStringInput | null,
  recordedDevice?: ModelSubscriptionStringInput | null,
  sameActivityOrder?: ModelSubscriptionIntInput | null,
  timesheetDayEntryID?: ModelSubscriptionIDInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionIntInput = {
  between?: Array< number | null > | null,
  eq?: number | null,
  ge?: number | null,
  gt?: number | null,
  in?: Array< number | null > | null,
  le?: number | null,
  lt?: number | null,
  ne?: number | null,
  notIn?: Array< number | null > | null,
};

export type ModelSubscriptionTimesheetDayEntryFilterInput = {
  and?: Array< ModelSubscriptionTimesheetDayEntryFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  dayDate?: ModelSubscriptionStringInput | null,
  dayEntryStatus?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  locationDayCategoryID?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionTimesheetDayEntryFilterInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionUserFilterInput = {
  and?: Array< ModelSubscriptionUserFilterInput | null > | null,
  birthday?: ModelSubscriptionStringInput | null,
  cognitoID?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  emailPrivate?: ModelSubscriptionStringInput | null,
  emailWork?: ModelSubscriptionStringInput | null,
  firstName?: ModelSubscriptionStringInput | null,
  genderTypeID?: ModelSubscriptionIDInput | null,
  id?: ModelSubscriptionIDInput | null,
  isUserActive?: ModelSubscriptionBooleanInput | null,
  lastActive?: ModelSubscriptionIntInput | null,
  lastName?: ModelSubscriptionStringInput | null,
  or?: Array< ModelSubscriptionUserFilterInput | null > | null,
  organisationID?: ModelSubscriptionIDInput | null,
  owner?: ModelStringInput | null,
  phoneNumber?: ModelSubscriptionStringInput | null,
  timeFormat?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  username?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionWorkingContractFilterInput = {
  and?: Array< ModelSubscriptionWorkingContractFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  description?: ModelSubscriptionStringInput | null,
  employmentTypeID?: ModelSubscriptionIDInput | null,
  hasTrialPeriod?: ModelSubscriptionBooleanInput | null,
  id?: ModelSubscriptionIDInput | null,
  jobTitleTypeID?: ModelSubscriptionIDInput | null,
  maxWorkingHoursPerWeek?: ModelSubscriptionIntInput | null,
  maxWorkingHoursPerYear?: ModelSubscriptionIntInput | null,
  or?: Array< ModelSubscriptionWorkingContractFilterInput | null > | null,
  owner?: ModelStringInput | null,
  salaryAmount?: ModelSubscriptionIntInput | null,
  salaryCurrency?: ModelSubscriptionStringInput | null,
  salaryPaymentFrequency?: ModelSubscriptionStringInput | null,
  trialPeriodEndDate?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  userID?: ModelSubscriptionIDInput | null,
  workingContractEndDate?: ModelSubscriptionStringInput | null,
  workingContractName?: ModelSubscriptionStringInput | null,
  workingContractStartDate?: ModelSubscriptionStringInput | null,
  workingContractStatus?: ModelSubscriptionStringInput | null,
  workingHoursPerPeriod?: ModelSubscriptionIntInput | null,
  workingHoursPeriodType?: ModelSubscriptionStringInput | null,
  workingTimeMode?: ModelSubscriptionStringInput | null,
  workingTimeModelID?: ModelSubscriptionIDInput | null,
};

export type ModelSubscriptionWorkingTimeModelFilterInput = {
  and?: Array< ModelSubscriptionWorkingTimeModelFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  description?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionWorkingTimeModelFilterInput | null > | null,
  organisationID?: ModelSubscriptionIDInput | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  workingTimeModelIsActive?: ModelSubscriptionBooleanInput | null,
  workingTimeModelName?: ModelSubscriptionStringInput | null,
};

export type ModelSubscriptionWorkingTimeModelDayFilterInput = {
  and?: Array< ModelSubscriptionWorkingTimeModelDayFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  locationDayCategoryID?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionWorkingTimeModelDayFilterInput | null > | null,
  owner?: ModelStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  weekday?: ModelSubscriptionStringInput | null,
  workingTimeModelID?: ModelSubscriptionIDInput | null,
};

export type ModelSubscriptionWorkingTimeModelDayActivityEntryFilterInput = {
  and?: Array< ModelSubscriptionWorkingTimeModelDayActivityEntryFilterInput | null > | null,
  createdAt?: ModelSubscriptionStringInput | null,
  id?: ModelSubscriptionIDInput | null,
  locationActivityTypeID?: ModelSubscriptionIDInput | null,
  or?: Array< ModelSubscriptionWorkingTimeModelDayActivityEntryFilterInput | null > | null,
  owner?: ModelStringInput | null,
  requestedActivityClockEndTime?: ModelSubscriptionStringInput | null,
  requestedActivityClockStartTime?: ModelSubscriptionStringInput | null,
  requestedActivityDuration?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  workingTimeModelDayID?: ModelSubscriptionIDInput | null,
  workingTimeModelType?: ModelSubscriptionStringInput | null,
};

export type AddCognitoUserQueryVariables = {
  email: string,
  firstName: string,
  groups: Array< string >,
  lastName: string,
  phone: string,
  salutation: string,
  temporaryPassword: string,
  userID: string,
  username: string,
};

export type AddCognitoUserQuery = {
  addCognitoUser?:  {
    __typename: "CognitoUser",
    createDate: string,
    customUsername: string,
    email: string,
    emailVerified: boolean,
    enabled: boolean,
    fax: string,
    firstName: string,
    group: string,
    groups:  Array< {
      __typename: "CognitoUserGroup",
      CreationDate: string,
      Description: string,
      GroupName: string,
      LastModifiedDate: string,
      Precedence: number,
      UserPoolId: string,
    } >,
    lastName: string,
    phone: string,
    salutation: string,
    userID: string,
    userSUB: string,
    userStatus: string,
    username: string,
  } | null,
};

export type BlockCognitoUserQueryVariables = {
  blocked: boolean,
  username: string,
};

export type BlockCognitoUserQuery = {
  blockCognitoUser?:  {
    __typename: "CognitoUser",
    createDate: string,
    customUsername: string,
    email: string,
    emailVerified: boolean,
    enabled: boolean,
    fax: string,
    firstName: string,
    group: string,
    groups:  Array< {
      __typename: "CognitoUserGroup",
      CreationDate: string,
      Description: string,
      GroupName: string,
      LastModifiedDate: string,
      Precedence: number,
      UserPoolId: string,
    } >,
    lastName: string,
    phone: string,
    salutation: string,
    userID: string,
    userSUB: string,
    userStatus: string,
    username: string,
  } | null,
};

export type DeleteCognitoUserQueryVariables = {
  username: string,
};

export type DeleteCognitoUserQuery = {
  deleteCognitoUser?:  {
    __typename: "CognitoUser",
    createDate: string,
    customUsername: string,
    email: string,
    emailVerified: boolean,
    enabled: boolean,
    fax: string,
    firstName: string,
    group: string,
    groups:  Array< {
      __typename: "CognitoUserGroup",
      CreationDate: string,
      Description: string,
      GroupName: string,
      LastModifiedDate: string,
      Precedence: number,
      UserPoolId: string,
    } >,
    lastName: string,
    phone: string,
    salutation: string,
    userID: string,
    userSUB: string,
    userStatus: string,
    username: string,
  } | null,
};

export type GetEmploymentTypeQueryVariables = {
  id: string,
};

export type GetEmploymentTypeQuery = {
  getEmploymentType?:  {
    __typename: "EmploymentType",
    createdAt: string,
    employmentTypeIsActive: boolean,
    employmentTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type GetGenderTypeQueryVariables = {
  id: string,
};

export type GetGenderTypeQuery = {
  getGenderType?:  {
    __typename: "GenderType",
    createdAt: string,
    genderTypeIsActive: boolean,
    genderTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type GetJobTitleTypeQueryVariables = {
  id: string,
};

export type GetJobTitleTypeQuery = {
  getJobTitleType?:  {
    __typename: "JobTitleType",
    JobTitleTypeIsActive: boolean,
    JobTitleTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type GetLocationQueryVariables = {
  id: string,
};

export type GetLocationQuery = {
  getLocation?:  {
    __typename: "Location",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    automaticWorkingTimeApproval?: boolean | null,
    contactPersonFirstName?: string | null,
    contactPersonLastName?: string | null,
    createdAt: string,
    description?: string | null,
    email?: string | null,
    id: string,
    isHeadquarter?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    legalForm?: string | null,
    legalName?: string | null,
    locationActivityTasks?:  {
      __typename: "ModelLocationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    locationActivityTypes?:  {
      __typename: "ModelLocationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    locationDayCategories?:  {
      __typename: "ModelLocationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    locationIsActive: boolean,
    locationName: string,
    managingDirectorFirstName?: string | null,
    managingDirectorLastName?: string | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    registrationNumber?: string | null,
    showDayCommentField?: boolean | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    vatID?: string | null,
    website?: string | null,
  } | null,
};

export type GetLocationActivityTaskQueryVariables = {
  id: string,
};

export type GetLocationActivityTaskQuery = {
  getLocationActivityTask?:  {
    __typename: "LocationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type GetLocationActivityTypeQueryVariables = {
  id: string,
};

export type GetLocationActivityTypeQuery = {
  getLocationActivityType?:  {
    __typename: "LocationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type GetLocationDayCategoryQueryVariables = {
  id: string,
};

export type GetLocationDayCategoryQuery = {
  getLocationDayCategory?:  {
    __typename: "LocationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayEntries?:  {
      __typename: "ModelTimesheetDayEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type GetLocationUserQueryVariables = {
  id: string,
};

export type GetLocationUserQuery = {
  getLocationUser?:  {
    __typename: "LocationUser",
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
  } | null,
};

export type GetOrganisationQueryVariables = {
  id: string,
};

export type GetOrganisationQuery = {
  getOrganisation?:  {
    __typename: "Organisation",
    automaticWorkingTimeApproval: boolean,
    createdAt: string,
    currency: string,
    description?: string | null,
    employmentTypes?:  {
      __typename: "ModelEmploymentTypeConnection",
      nextToken?: string | null,
    } | null,
    genderTypes?:  {
      __typename: "ModelGenderTypeConnection",
      nextToken?: string | null,
    } | null,
    headquarterLocation?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    headquarterLocationID?: string | null,
    id: string,
    industry: string,
    jobTitleTypes?:  {
      __typename: "ModelJobTitleTypeConnection",
      nextToken?: string | null,
    } | null,
    language: string,
    locations?:  {
      __typename: "ModelLocationConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTasks?:  {
      __typename: "ModelOrganisationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTypes?:  {
      __typename: "ModelOrganisationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    organisationDayCategories?:  {
      __typename: "ModelOrganisationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    organisationName: string,
    owner?: string | null,
    showDayCommentField: boolean,
    timeFormat: TimeFormat,
    timezone: string,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
    weekConfig: WeekConfig,
    workingTimeModels?:  {
      __typename: "ModelWorkingTimeModelConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type GetOrganisationActivityTaskQueryVariables = {
  id: string,
};

export type GetOrganisationActivityTaskQuery = {
  getOrganisationActivityTask?:  {
    __typename: "OrganisationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type GetOrganisationActivityTypeQueryVariables = {
  id: string,
};

export type GetOrganisationActivityTypeQuery = {
  getOrganisationActivityType?:  {
    __typename: "OrganisationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
  } | null,
};

export type GetOrganisationDayCategoryQueryVariables = {
  id: string,
};

export type GetOrganisationDayCategoryQuery = {
  getOrganisationDayCategory?:  {
    __typename: "OrganisationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type GetTimesheetDayActivityEntryQueryVariables = {
  id: string,
};

export type GetTimesheetDayActivityEntryQuery = {
  getTimesheetDayActivityEntry?:  {
    __typename: "TimesheetDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityTask?:  {
      __typename: "LocationActivityTask",
      activityTaskName: string,
      createdAt: string,
      description?: string | null,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationActivityTaskID: string,
    owner?: string | null,
    recordedActivityClockEndTime?: string | null,
    recordedActivityClockStartTime?: string | null,
    recordedDevice?: DeviceType | null,
    sameActivityOrder: number,
    timesheetDayEntry?:  {
      __typename: "TimesheetDayEntry",
      createdAt: string,
      dayDate: string,
      dayEntryStatus: DayEntryStatus,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    timesheetDayEntryID: string,
    updatedAt: string,
  } | null,
};

export type GetTimesheetDayEntryQueryVariables = {
  id: string,
};

export type GetTimesheetDayEntryQuery = {
  getTimesheetDayEntry?:  {
    __typename: "TimesheetDayEntry",
    createdAt: string,
    dayDate: string,
    dayEntryStatus: DayEntryStatus,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type GetUserQueryVariables = {
  id: string,
};

export type GetUserQuery = {
  getUser?:  {
    __typename: "User",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    avatar?:  {
      __typename: "S3Resource",
      bucket: string,
      extension: string,
      fromDatabase: boolean,
      isSafeSearch: boolean,
      key: string,
      preview: string,
      processing: boolean,
      region: string,
      s3ResourceID: string,
      safeSearchRequestSuccess: boolean,
      size: number,
      type: string,
      uploadStatus: boolean,
      uploading: boolean,
    } | null,
    birthday?: string | null,
    cognitoID: string,
    cognitoUser?:  {
      __typename: "CognitoUser",
      createDate: string,
      customUsername: string,
      email: string,
      emailVerified: boolean,
      enabled: boolean,
      fax: string,
      firstName: string,
      group: string,
      lastName: string,
      phone: string,
      salutation: string,
      userID: string,
      userSUB: string,
      userStatus: string,
      username: string,
    } | null,
    cognitoUserGroup?:  {
      __typename: "CognitoUserGroup",
      CreationDate: string,
      Description: string,
      GroupName: string,
      LastModifiedDate: string,
      Precedence: number,
      UserPoolId: string,
    } | null,
    createdAt: string,
    emailPrivate?: string | null,
    emailWork: string,
    firstName: string,
    genderType?:  {
      __typename: "GenderType",
      createdAt: string,
      genderTypeIsActive: boolean,
      genderTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    genderTypeID?: string | null,
    id: string,
    isUserActive: boolean,
    lastActive: number,
    lastName: string,
    locations?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    timeFormat?: TimeFormat | null,
    updatedAt: string,
    userSettings?:  {
      __typename: "UserSettings",
      tableSpacing: string,
      tableTheme: string,
    } | null,
    username: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type GetWorkingContractQueryVariables = {
  id: string,
};

export type GetWorkingContractQuery = {
  getWorkingContract?:  {
    __typename: "WorkingContract",
    createdAt: string,
    description?: string | null,
    employmentType?:  {
      __typename: "EmploymentType",
      createdAt: string,
      employmentTypeIsActive: boolean,
      employmentTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    employmentTypeID?: string | null,
    hasTrialPeriod: boolean,
    id: string,
    jobTitleType?:  {
      __typename: "JobTitleType",
      JobTitleTypeIsActive: boolean,
      JobTitleTypeLabel: string,
      createdAt: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    jobTitleTypeID?: string | null,
    maxWorkingHoursPerWeek?: number | null,
    maxWorkingHoursPerYear?: number | null,
    owner?: string | null,
    salaryAmount?: number | null,
    salaryCurrency?: string | null,
    salaryPaymentFrequency?: SalaryPaymentFrequency | null,
    trialPeriodEndDate?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
    workingContractEndDate?: string | null,
    workingContractName: string,
    workingContractStartDate?: string | null,
    workingContractStatus: WorkingContractStatus,
    workingHoursPerPeriod?: number | null,
    workingHoursPeriodType?: WorkingHoursPeriodType | null,
    workingTimeMode?: WorkingTimeMode | null,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelID?: string | null,
  } | null,
};

export type GetWorkingTimeModelQueryVariables = {
  id: string,
};

export type GetWorkingTimeModelQuery = {
  getWorkingTimeModel?:  {
    __typename: "WorkingTimeModel",
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelIsActive: boolean,
    workingTimeModelName: string,
  } | null,
};

export type GetWorkingTimeModelDayQueryVariables = {
  id: string,
};

export type GetWorkingTimeModelDayQuery = {
  getWorkingTimeModelDay?:  {
    __typename: "WorkingTimeModelDay",
    createdAt: string,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    updatedAt: string,
    weekday: Weekday,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelID: string,
  } | null,
};

export type GetWorkingTimeModelDayActivityEntryQueryVariables = {
  id: string,
};

export type GetWorkingTimeModelDayActivityEntryQuery = {
  getWorkingTimeModelDayActivityEntry?:  {
    __typename: "WorkingTimeModelDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityType?:  {
      __typename: "LocationActivityType",
      activityTypeBillable: boolean,
      activityTypeIsActive: boolean,
      activityTypeLabel: string,
      createdAt: string,
      id: string,
      locationID: string,
      owner?: string | null,
      showCommentTextarea: boolean,
      showTaskSelectField: boolean,
      updatedAt: string,
    } | null,
    locationActivityTypeID: string,
    owner?: string | null,
    requestedActivityClockEndTime?: string | null,
    requestedActivityClockStartTime?: string | null,
    requestedActivityDuration?: string | null,
    updatedAt: string,
    workingTimeModelDay?:  {
      __typename: "WorkingTimeModelDay",
      createdAt: string,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
      weekday: Weekday,
      workingTimeModelID: string,
    } | null,
    workingTimeModelDayID: string,
    workingTimeModelType: WorkingTimeModelType,
  } | null,
};

export type ListCognitoUsersQueryVariables = {
};

export type ListCognitoUsersQuery = {
  listCognitoUsers:  Array< {
    __typename: "CognitoUser",
    createDate: string,
    customUsername: string,
    email: string,
    emailVerified: boolean,
    enabled: boolean,
    fax: string,
    firstName: string,
    group: string,
    groups:  Array< {
      __typename: "CognitoUserGroup",
      CreationDate: string,
      Description: string,
      GroupName: string,
      LastModifiedDate: string,
      Precedence: number,
      UserPoolId: string,
    } >,
    lastName: string,
    phone: string,
    salutation: string,
    userID: string,
    userSUB: string,
    userStatus: string,
    username: string,
  } >,
};

export type ListEmploymentTypesQueryVariables = {
  filter?: ModelEmploymentTypeFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListEmploymentTypesQuery = {
  listEmploymentTypes?:  {
    __typename: "ModelEmploymentTypeConnection",
    items:  Array< {
      __typename: "EmploymentType",
      createdAt: string,
      employmentTypeIsActive: boolean,
      employmentTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListGenderTypesQueryVariables = {
  filter?: ModelGenderTypeFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListGenderTypesQuery = {
  listGenderTypes?:  {
    __typename: "ModelGenderTypeConnection",
    items:  Array< {
      __typename: "GenderType",
      createdAt: string,
      genderTypeIsActive: boolean,
      genderTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListJobTitleTypesQueryVariables = {
  filter?: ModelJobTitleTypeFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListJobTitleTypesQuery = {
  listJobTitleTypes?:  {
    __typename: "ModelJobTitleTypeConnection",
    items:  Array< {
      __typename: "JobTitleType",
      JobTitleTypeIsActive: boolean,
      JobTitleTypeLabel: string,
      createdAt: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListLocationActivityTasksQueryVariables = {
  filter?: ModelLocationActivityTaskFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListLocationActivityTasksQuery = {
  listLocationActivityTasks?:  {
    __typename: "ModelLocationActivityTaskConnection",
    items:  Array< {
      __typename: "LocationActivityTask",
      activityTaskName: string,
      createdAt: string,
      description?: string | null,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListLocationActivityTypesQueryVariables = {
  filter?: ModelLocationActivityTypeFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListLocationActivityTypesQuery = {
  listLocationActivityTypes?:  {
    __typename: "ModelLocationActivityTypeConnection",
    items:  Array< {
      __typename: "LocationActivityType",
      activityTypeBillable: boolean,
      activityTypeIsActive: boolean,
      activityTypeLabel: string,
      createdAt: string,
      id: string,
      locationID: string,
      owner?: string | null,
      showCommentTextarea: boolean,
      showTaskSelectField: boolean,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListLocationDayCategoriesQueryVariables = {
  filter?: ModelLocationDayCategoryFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListLocationDayCategoriesQuery = {
  listLocationDayCategories?:  {
    __typename: "ModelLocationDayCategoryConnection",
    items:  Array< {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListLocationUsersQueryVariables = {
  filter?: ModelLocationUserFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListLocationUsersQuery = {
  listLocationUsers?:  {
    __typename: "ModelLocationUserConnection",
    items:  Array< {
      __typename: "LocationUser",
      createdAt: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
      userID: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListLocationsQueryVariables = {
  filter?: ModelLocationFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListLocationsQuery = {
  listLocations?:  {
    __typename: "ModelLocationConnection",
    items:  Array< {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListOrganisationActivityTasksQueryVariables = {
  filter?: ModelOrganisationActivityTaskFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListOrganisationActivityTasksQuery = {
  listOrganisationActivityTasks?:  {
    __typename: "ModelOrganisationActivityTaskConnection",
    items:  Array< {
      __typename: "OrganisationActivityTask",
      activityTaskName: string,
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListOrganisationActivityTypesQueryVariables = {
  filter?: ModelOrganisationActivityTypeFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListOrganisationActivityTypesQuery = {
  listOrganisationActivityTypes?:  {
    __typename: "ModelOrganisationActivityTypeConnection",
    items:  Array< {
      __typename: "OrganisationActivityType",
      activityTypeBillable: boolean,
      activityTypeIsActive: boolean,
      activityTypeLabel: string,
      createdAt: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      showCommentTextarea: boolean,
      showTaskSelectField: boolean,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListOrganisationDayCategoriesQueryVariables = {
  filter?: ModelOrganisationDayCategoryFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListOrganisationDayCategoriesQuery = {
  listOrganisationDayCategories?:  {
    __typename: "ModelOrganisationDayCategoryConnection",
    items:  Array< {
      __typename: "OrganisationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListOrganisationsQueryVariables = {
  filter?: ModelOrganisationFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListOrganisationsQuery = {
  listOrganisations?:  {
    __typename: "ModelOrganisationConnection",
    items:  Array< {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListTimesheetDayActivityEntriesQueryVariables = {
  filter?: ModelTimesheetDayActivityEntryFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListTimesheetDayActivityEntriesQuery = {
  listTimesheetDayActivityEntries?:  {
    __typename: "ModelTimesheetDayActivityEntryConnection",
    items:  Array< {
      __typename: "TimesheetDayActivityEntry",
      createdAt: string,
      id: string,
      locationActivityTaskID: string,
      owner?: string | null,
      recordedActivityClockEndTime?: string | null,
      recordedActivityClockStartTime?: string | null,
      recordedDevice?: DeviceType | null,
      sameActivityOrder: number,
      timesheetDayEntryID: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListTimesheetDayEntriesQueryVariables = {
  filter?: ModelTimesheetDayEntryFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListTimesheetDayEntriesQuery = {
  listTimesheetDayEntries?:  {
    __typename: "ModelTimesheetDayEntryConnection",
    items:  Array< {
      __typename: "TimesheetDayEntry",
      createdAt: string,
      dayDate: string,
      dayEntryStatus: DayEntryStatus,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListUsersQueryVariables = {
  filter?: ModelUserFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListUsersQuery = {
  listUsers?:  {
    __typename: "ModelUserConnection",
    items:  Array< {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListWorkingContractsQueryVariables = {
  filter?: ModelWorkingContractFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListWorkingContractsQuery = {
  listWorkingContracts?:  {
    __typename: "ModelWorkingContractConnection",
    items:  Array< {
      __typename: "WorkingContract",
      createdAt: string,
      description?: string | null,
      employmentTypeID?: string | null,
      hasTrialPeriod: boolean,
      id: string,
      jobTitleTypeID?: string | null,
      maxWorkingHoursPerWeek?: number | null,
      maxWorkingHoursPerYear?: number | null,
      owner?: string | null,
      salaryAmount?: number | null,
      salaryCurrency?: string | null,
      salaryPaymentFrequency?: SalaryPaymentFrequency | null,
      trialPeriodEndDate?: string | null,
      updatedAt: string,
      userID: string,
      workingContractEndDate?: string | null,
      workingContractName: string,
      workingContractStartDate?: string | null,
      workingContractStatus: WorkingContractStatus,
      workingHoursPerPeriod?: number | null,
      workingHoursPeriodType?: WorkingHoursPeriodType | null,
      workingTimeMode?: WorkingTimeMode | null,
      workingTimeModelID?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListWorkingTimeModelDayActivityEntriesQueryVariables = {
  filter?: ModelWorkingTimeModelDayActivityEntryFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListWorkingTimeModelDayActivityEntriesQuery = {
  listWorkingTimeModelDayActivityEntries?:  {
    __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
    items:  Array< {
      __typename: "WorkingTimeModelDayActivityEntry",
      createdAt: string,
      id: string,
      locationActivityTypeID: string,
      owner?: string | null,
      requestedActivityClockEndTime?: string | null,
      requestedActivityClockStartTime?: string | null,
      requestedActivityDuration?: string | null,
      updatedAt: string,
      workingTimeModelDayID: string,
      workingTimeModelType: WorkingTimeModelType,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListWorkingTimeModelDaysQueryVariables = {
  filter?: ModelWorkingTimeModelDayFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListWorkingTimeModelDaysQuery = {
  listWorkingTimeModelDays?:  {
    __typename: "ModelWorkingTimeModelDayConnection",
    items:  Array< {
      __typename: "WorkingTimeModelDay",
      createdAt: string,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
      weekday: Weekday,
      workingTimeModelID: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ListWorkingTimeModelsQueryVariables = {
  filter?: ModelWorkingTimeModelFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListWorkingTimeModelsQuery = {
  listWorkingTimeModels?:  {
    __typename: "ModelWorkingTimeModelConnection",
    items:  Array< {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type UpdateCognitoUserQueryVariables = {
  changePassword: boolean,
  firstName: string,
  groups: Array< string >,
  lastName: string,
  password: string,
  phone: string,
  salutation: string,
  username: string,
};

export type UpdateCognitoUserQuery = {
  updateCognitoUser?:  {
    __typename: "CognitoUser",
    createDate: string,
    customUsername: string,
    email: string,
    emailVerified: boolean,
    enabled: boolean,
    fax: string,
    firstName: string,
    group: string,
    groups:  Array< {
      __typename: "CognitoUserGroup",
      CreationDate: string,
      Description: string,
      GroupName: string,
      LastModifiedDate: string,
      Precedence: number,
      UserPoolId: string,
    } >,
    lastName: string,
    phone: string,
    salutation: string,
    userID: string,
    userSUB: string,
    userStatus: string,
    username: string,
  } | null,
};

export type CreateEmploymentTypeMutationVariables = {
  condition?: ModelEmploymentTypeConditionInput | null,
  input: CreateEmploymentTypeInput,
};

export type CreateEmploymentTypeMutation = {
  createEmploymentType?:  {
    __typename: "EmploymentType",
    createdAt: string,
    employmentTypeIsActive: boolean,
    employmentTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type CreateGenderTypeMutationVariables = {
  condition?: ModelGenderTypeConditionInput | null,
  input: CreateGenderTypeInput,
};

export type CreateGenderTypeMutation = {
  createGenderType?:  {
    __typename: "GenderType",
    createdAt: string,
    genderTypeIsActive: boolean,
    genderTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type CreateJobTitleTypeMutationVariables = {
  condition?: ModelJobTitleTypeConditionInput | null,
  input: CreateJobTitleTypeInput,
};

export type CreateJobTitleTypeMutation = {
  createJobTitleType?:  {
    __typename: "JobTitleType",
    JobTitleTypeIsActive: boolean,
    JobTitleTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type CreateLocationMutationVariables = {
  condition?: ModelLocationConditionInput | null,
  input: CreateLocationInput,
};

export type CreateLocationMutation = {
  createLocation?:  {
    __typename: "Location",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    automaticWorkingTimeApproval?: boolean | null,
    contactPersonFirstName?: string | null,
    contactPersonLastName?: string | null,
    createdAt: string,
    description?: string | null,
    email?: string | null,
    id: string,
    isHeadquarter?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    legalForm?: string | null,
    legalName?: string | null,
    locationActivityTasks?:  {
      __typename: "ModelLocationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    locationActivityTypes?:  {
      __typename: "ModelLocationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    locationDayCategories?:  {
      __typename: "ModelLocationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    locationIsActive: boolean,
    locationName: string,
    managingDirectorFirstName?: string | null,
    managingDirectorLastName?: string | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    registrationNumber?: string | null,
    showDayCommentField?: boolean | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    vatID?: string | null,
    website?: string | null,
  } | null,
};

export type CreateLocationActivityTaskMutationVariables = {
  condition?: ModelLocationActivityTaskConditionInput | null,
  input: CreateLocationActivityTaskInput,
};

export type CreateLocationActivityTaskMutation = {
  createLocationActivityTask?:  {
    __typename: "LocationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type CreateLocationActivityTypeMutationVariables = {
  condition?: ModelLocationActivityTypeConditionInput | null,
  input: CreateLocationActivityTypeInput,
};

export type CreateLocationActivityTypeMutation = {
  createLocationActivityType?:  {
    __typename: "LocationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type CreateLocationDayCategoryMutationVariables = {
  condition?: ModelLocationDayCategoryConditionInput | null,
  input: CreateLocationDayCategoryInput,
};

export type CreateLocationDayCategoryMutation = {
  createLocationDayCategory?:  {
    __typename: "LocationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayEntries?:  {
      __typename: "ModelTimesheetDayEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type CreateLocationUserMutationVariables = {
  condition?: ModelLocationUserConditionInput | null,
  input: CreateLocationUserInput,
};

export type CreateLocationUserMutation = {
  createLocationUser?:  {
    __typename: "LocationUser",
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
  } | null,
};

export type CreateOrganisationMutationVariables = {
  condition?: ModelOrganisationConditionInput | null,
  input: CreateOrganisationInput,
};

export type CreateOrganisationMutation = {
  createOrganisation?:  {
    __typename: "Organisation",
    automaticWorkingTimeApproval: boolean,
    createdAt: string,
    currency: string,
    description?: string | null,
    employmentTypes?:  {
      __typename: "ModelEmploymentTypeConnection",
      nextToken?: string | null,
    } | null,
    genderTypes?:  {
      __typename: "ModelGenderTypeConnection",
      nextToken?: string | null,
    } | null,
    headquarterLocation?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    headquarterLocationID?: string | null,
    id: string,
    industry: string,
    jobTitleTypes?:  {
      __typename: "ModelJobTitleTypeConnection",
      nextToken?: string | null,
    } | null,
    language: string,
    locations?:  {
      __typename: "ModelLocationConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTasks?:  {
      __typename: "ModelOrganisationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTypes?:  {
      __typename: "ModelOrganisationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    organisationDayCategories?:  {
      __typename: "ModelOrganisationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    organisationName: string,
    owner?: string | null,
    showDayCommentField: boolean,
    timeFormat: TimeFormat,
    timezone: string,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
    weekConfig: WeekConfig,
    workingTimeModels?:  {
      __typename: "ModelWorkingTimeModelConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type CreateOrganisationActivityTaskMutationVariables = {
  condition?: ModelOrganisationActivityTaskConditionInput | null,
  input: CreateOrganisationActivityTaskInput,
};

export type CreateOrganisationActivityTaskMutation = {
  createOrganisationActivityTask?:  {
    __typename: "OrganisationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type CreateOrganisationActivityTypeMutationVariables = {
  condition?: ModelOrganisationActivityTypeConditionInput | null,
  input: CreateOrganisationActivityTypeInput,
};

export type CreateOrganisationActivityTypeMutation = {
  createOrganisationActivityType?:  {
    __typename: "OrganisationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
  } | null,
};

export type CreateOrganisationDayCategoryMutationVariables = {
  condition?: ModelOrganisationDayCategoryConditionInput | null,
  input: CreateOrganisationDayCategoryInput,
};

export type CreateOrganisationDayCategoryMutation = {
  createOrganisationDayCategory?:  {
    __typename: "OrganisationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type CreateTimesheetDayActivityEntryMutationVariables = {
  condition?: ModelTimesheetDayActivityEntryConditionInput | null,
  input: CreateTimesheetDayActivityEntryInput,
};

export type CreateTimesheetDayActivityEntryMutation = {
  createTimesheetDayActivityEntry?:  {
    __typename: "TimesheetDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityTask?:  {
      __typename: "LocationActivityTask",
      activityTaskName: string,
      createdAt: string,
      description?: string | null,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationActivityTaskID: string,
    owner?: string | null,
    recordedActivityClockEndTime?: string | null,
    recordedActivityClockStartTime?: string | null,
    recordedDevice?: DeviceType | null,
    sameActivityOrder: number,
    timesheetDayEntry?:  {
      __typename: "TimesheetDayEntry",
      createdAt: string,
      dayDate: string,
      dayEntryStatus: DayEntryStatus,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    timesheetDayEntryID: string,
    updatedAt: string,
  } | null,
};

export type CreateTimesheetDayEntryMutationVariables = {
  condition?: ModelTimesheetDayEntryConditionInput | null,
  input: CreateTimesheetDayEntryInput,
};

export type CreateTimesheetDayEntryMutation = {
  createTimesheetDayEntry?:  {
    __typename: "TimesheetDayEntry",
    createdAt: string,
    dayDate: string,
    dayEntryStatus: DayEntryStatus,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type CreateUserMutationVariables = {
  condition?: ModelUserConditionInput | null,
  input: CreateUserInput,
};

export type CreateUserMutation = {
  createUser?:  {
    __typename: "User",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    avatar?:  {
      __typename: "S3Resource",
      bucket: string,
      extension: string,
      fromDatabase: boolean,
      isSafeSearch: boolean,
      key: string,
      preview: string,
      processing: boolean,
      region: string,
      s3ResourceID: string,
      safeSearchRequestSuccess: boolean,
      size: number,
      type: string,
      uploadStatus: boolean,
      uploading: boolean,
    } | null,
    birthday?: string | null,
    cognitoID: string,
    cognitoUser?:  {
      __typename: "CognitoUser",
      createDate: string,
      customUsername: string,
      email: string,
      emailVerified: boolean,
      enabled: boolean,
      fax: string,
      firstName: string,
      group: string,
      lastName: string,
      phone: string,
      salutation: string,
      userID: string,
      userSUB: string,
      userStatus: string,
      username: string,
    } | null,
    cognitoUserGroup?:  {
      __typename: "CognitoUserGroup",
      CreationDate: string,
      Description: string,
      GroupName: string,
      LastModifiedDate: string,
      Precedence: number,
      UserPoolId: string,
    } | null,
    createdAt: string,
    emailPrivate?: string | null,
    emailWork: string,
    firstName: string,
    genderType?:  {
      __typename: "GenderType",
      createdAt: string,
      genderTypeIsActive: boolean,
      genderTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    genderTypeID?: string | null,
    id: string,
    isUserActive: boolean,
    lastActive: number,
    lastName: string,
    locations?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    timeFormat?: TimeFormat | null,
    updatedAt: string,
    userSettings?:  {
      __typename: "UserSettings",
      tableSpacing: string,
      tableTheme: string,
    } | null,
    username: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type CreateWorkingContractMutationVariables = {
  condition?: ModelWorkingContractConditionInput | null,
  input: CreateWorkingContractInput,
};

export type CreateWorkingContractMutation = {
  createWorkingContract?:  {
    __typename: "WorkingContract",
    createdAt: string,
    description?: string | null,
    employmentType?:  {
      __typename: "EmploymentType",
      createdAt: string,
      employmentTypeIsActive: boolean,
      employmentTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    employmentTypeID?: string | null,
    hasTrialPeriod: boolean,
    id: string,
    jobTitleType?:  {
      __typename: "JobTitleType",
      JobTitleTypeIsActive: boolean,
      JobTitleTypeLabel: string,
      createdAt: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    jobTitleTypeID?: string | null,
    maxWorkingHoursPerWeek?: number | null,
    maxWorkingHoursPerYear?: number | null,
    owner?: string | null,
    salaryAmount?: number | null,
    salaryCurrency?: string | null,
    salaryPaymentFrequency?: SalaryPaymentFrequency | null,
    trialPeriodEndDate?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
    workingContractEndDate?: string | null,
    workingContractName: string,
    workingContractStartDate?: string | null,
    workingContractStatus: WorkingContractStatus,
    workingHoursPerPeriod?: number | null,
    workingHoursPeriodType?: WorkingHoursPeriodType | null,
    workingTimeMode?: WorkingTimeMode | null,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelID?: string | null,
  } | null,
};

export type CreateWorkingTimeModelMutationVariables = {
  condition?: ModelWorkingTimeModelConditionInput | null,
  input: CreateWorkingTimeModelInput,
};

export type CreateWorkingTimeModelMutation = {
  createWorkingTimeModel?:  {
    __typename: "WorkingTimeModel",
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelIsActive: boolean,
    workingTimeModelName: string,
  } | null,
};

export type CreateWorkingTimeModelDayMutationVariables = {
  condition?: ModelWorkingTimeModelDayConditionInput | null,
  input: CreateWorkingTimeModelDayInput,
};

export type CreateWorkingTimeModelDayMutation = {
  createWorkingTimeModelDay?:  {
    __typename: "WorkingTimeModelDay",
    createdAt: string,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    updatedAt: string,
    weekday: Weekday,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelID: string,
  } | null,
};

export type CreateWorkingTimeModelDayActivityEntryMutationVariables = {
  condition?: ModelWorkingTimeModelDayActivityEntryConditionInput | null,
  input: CreateWorkingTimeModelDayActivityEntryInput,
};

export type CreateWorkingTimeModelDayActivityEntryMutation = {
  createWorkingTimeModelDayActivityEntry?:  {
    __typename: "WorkingTimeModelDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityType?:  {
      __typename: "LocationActivityType",
      activityTypeBillable: boolean,
      activityTypeIsActive: boolean,
      activityTypeLabel: string,
      createdAt: string,
      id: string,
      locationID: string,
      owner?: string | null,
      showCommentTextarea: boolean,
      showTaskSelectField: boolean,
      updatedAt: string,
    } | null,
    locationActivityTypeID: string,
    owner?: string | null,
    requestedActivityClockEndTime?: string | null,
    requestedActivityClockStartTime?: string | null,
    requestedActivityDuration?: string | null,
    updatedAt: string,
    workingTimeModelDay?:  {
      __typename: "WorkingTimeModelDay",
      createdAt: string,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
      weekday: Weekday,
      workingTimeModelID: string,
    } | null,
    workingTimeModelDayID: string,
    workingTimeModelType: WorkingTimeModelType,
  } | null,
};

export type DeleteEmploymentTypeMutationVariables = {
  condition?: ModelEmploymentTypeConditionInput | null,
  input: DeleteEmploymentTypeInput,
};

export type DeleteEmploymentTypeMutation = {
  deleteEmploymentType?:  {
    __typename: "EmploymentType",
    createdAt: string,
    employmentTypeIsActive: boolean,
    employmentTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type DeleteGenderTypeMutationVariables = {
  condition?: ModelGenderTypeConditionInput | null,
  input: DeleteGenderTypeInput,
};

export type DeleteGenderTypeMutation = {
  deleteGenderType?:  {
    __typename: "GenderType",
    createdAt: string,
    genderTypeIsActive: boolean,
    genderTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type DeleteJobTitleTypeMutationVariables = {
  condition?: ModelJobTitleTypeConditionInput | null,
  input: DeleteJobTitleTypeInput,
};

export type DeleteJobTitleTypeMutation = {
  deleteJobTitleType?:  {
    __typename: "JobTitleType",
    JobTitleTypeIsActive: boolean,
    JobTitleTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type DeleteLocationMutationVariables = {
  condition?: ModelLocationConditionInput | null,
  input: DeleteLocationInput,
};

export type DeleteLocationMutation = {
  deleteLocation?:  {
    __typename: "Location",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    automaticWorkingTimeApproval?: boolean | null,
    contactPersonFirstName?: string | null,
    contactPersonLastName?: string | null,
    createdAt: string,
    description?: string | null,
    email?: string | null,
    id: string,
    isHeadquarter?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    legalForm?: string | null,
    legalName?: string | null,
    locationActivityTasks?:  {
      __typename: "ModelLocationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    locationActivityTypes?:  {
      __typename: "ModelLocationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    locationDayCategories?:  {
      __typename: "ModelLocationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    locationIsActive: boolean,
    locationName: string,
    managingDirectorFirstName?: string | null,
    managingDirectorLastName?: string | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    registrationNumber?: string | null,
    showDayCommentField?: boolean | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    vatID?: string | null,
    website?: string | null,
  } | null,
};

export type DeleteLocationActivityTaskMutationVariables = {
  condition?: ModelLocationActivityTaskConditionInput | null,
  input: DeleteLocationActivityTaskInput,
};

export type DeleteLocationActivityTaskMutation = {
  deleteLocationActivityTask?:  {
    __typename: "LocationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type DeleteLocationActivityTypeMutationVariables = {
  condition?: ModelLocationActivityTypeConditionInput | null,
  input: DeleteLocationActivityTypeInput,
};

export type DeleteLocationActivityTypeMutation = {
  deleteLocationActivityType?:  {
    __typename: "LocationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type DeleteLocationDayCategoryMutationVariables = {
  condition?: ModelLocationDayCategoryConditionInput | null,
  input: DeleteLocationDayCategoryInput,
};

export type DeleteLocationDayCategoryMutation = {
  deleteLocationDayCategory?:  {
    __typename: "LocationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayEntries?:  {
      __typename: "ModelTimesheetDayEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type DeleteLocationUserMutationVariables = {
  condition?: ModelLocationUserConditionInput | null,
  input: DeleteLocationUserInput,
};

export type DeleteLocationUserMutation = {
  deleteLocationUser?:  {
    __typename: "LocationUser",
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
  } | null,
};

export type DeleteOrganisationMutationVariables = {
  condition?: ModelOrganisationConditionInput | null,
  input: DeleteOrganisationInput,
};

export type DeleteOrganisationMutation = {
  deleteOrganisation?:  {
    __typename: "Organisation",
    automaticWorkingTimeApproval: boolean,
    createdAt: string,
    currency: string,
    description?: string | null,
    employmentTypes?:  {
      __typename: "ModelEmploymentTypeConnection",
      nextToken?: string | null,
    } | null,
    genderTypes?:  {
      __typename: "ModelGenderTypeConnection",
      nextToken?: string | null,
    } | null,
    headquarterLocation?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    headquarterLocationID?: string | null,
    id: string,
    industry: string,
    jobTitleTypes?:  {
      __typename: "ModelJobTitleTypeConnection",
      nextToken?: string | null,
    } | null,
    language: string,
    locations?:  {
      __typename: "ModelLocationConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTasks?:  {
      __typename: "ModelOrganisationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTypes?:  {
      __typename: "ModelOrganisationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    organisationDayCategories?:  {
      __typename: "ModelOrganisationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    organisationName: string,
    owner?: string | null,
    showDayCommentField: boolean,
    timeFormat: TimeFormat,
    timezone: string,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
    weekConfig: WeekConfig,
    workingTimeModels?:  {
      __typename: "ModelWorkingTimeModelConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type DeleteOrganisationActivityTaskMutationVariables = {
  condition?: ModelOrganisationActivityTaskConditionInput | null,
  input: DeleteOrganisationActivityTaskInput,
};

export type DeleteOrganisationActivityTaskMutation = {
  deleteOrganisationActivityTask?:  {
    __typename: "OrganisationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type DeleteOrganisationActivityTypeMutationVariables = {
  condition?: ModelOrganisationActivityTypeConditionInput | null,
  input: DeleteOrganisationActivityTypeInput,
};

export type DeleteOrganisationActivityTypeMutation = {
  deleteOrganisationActivityType?:  {
    __typename: "OrganisationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
  } | null,
};

export type DeleteOrganisationDayCategoryMutationVariables = {
  condition?: ModelOrganisationDayCategoryConditionInput | null,
  input: DeleteOrganisationDayCategoryInput,
};

export type DeleteOrganisationDayCategoryMutation = {
  deleteOrganisationDayCategory?:  {
    __typename: "OrganisationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type DeleteTimesheetDayActivityEntryMutationVariables = {
  condition?: ModelTimesheetDayActivityEntryConditionInput | null,
  input: DeleteTimesheetDayActivityEntryInput,
};

export type DeleteTimesheetDayActivityEntryMutation = {
  deleteTimesheetDayActivityEntry?:  {
    __typename: "TimesheetDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityTask?:  {
      __typename: "LocationActivityTask",
      activityTaskName: string,
      createdAt: string,
      description?: string | null,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationActivityTaskID: string,
    owner?: string | null,
    recordedActivityClockEndTime?: string | null,
    recordedActivityClockStartTime?: string | null,
    recordedDevice?: DeviceType | null,
    sameActivityOrder: number,
    timesheetDayEntry?:  {
      __typename: "TimesheetDayEntry",
      createdAt: string,
      dayDate: string,
      dayEntryStatus: DayEntryStatus,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    timesheetDayEntryID: string,
    updatedAt: string,
  } | null,
};

export type DeleteTimesheetDayEntryMutationVariables = {
  condition?: ModelTimesheetDayEntryConditionInput | null,
  input: DeleteTimesheetDayEntryInput,
};

export type DeleteTimesheetDayEntryMutation = {
  deleteTimesheetDayEntry?:  {
    __typename: "TimesheetDayEntry",
    createdAt: string,
    dayDate: string,
    dayEntryStatus: DayEntryStatus,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type DeleteUserMutationVariables = {
  condition?: ModelUserConditionInput | null,
  input: DeleteUserInput,
};

export type DeleteUserMutation = {
  deleteUser?:  {
    __typename: "User",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    avatar?:  {
      __typename: "S3Resource",
      bucket: string,
      extension: string,
      fromDatabase: boolean,
      isSafeSearch: boolean,
      key: string,
      preview: string,
      processing: boolean,
      region: string,
      s3ResourceID: string,
      safeSearchRequestSuccess: boolean,
      size: number,
      type: string,
      uploadStatus: boolean,
      uploading: boolean,
    } | null,
    birthday?: string | null,
    cognitoID: string,
    cognitoUser?:  {
      __typename: "CognitoUser",
      createDate: string,
      customUsername: string,
      email: string,
      emailVerified: boolean,
      enabled: boolean,
      fax: string,
      firstName: string,
      group: string,
      lastName: string,
      phone: string,
      salutation: string,
      userID: string,
      userSUB: string,
      userStatus: string,
      username: string,
    } | null,
    cognitoUserGroup?:  {
      __typename: "CognitoUserGroup",
      CreationDate: string,
      Description: string,
      GroupName: string,
      LastModifiedDate: string,
      Precedence: number,
      UserPoolId: string,
    } | null,
    createdAt: string,
    emailPrivate?: string | null,
    emailWork: string,
    firstName: string,
    genderType?:  {
      __typename: "GenderType",
      createdAt: string,
      genderTypeIsActive: boolean,
      genderTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    genderTypeID?: string | null,
    id: string,
    isUserActive: boolean,
    lastActive: number,
    lastName: string,
    locations?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    timeFormat?: TimeFormat | null,
    updatedAt: string,
    userSettings?:  {
      __typename: "UserSettings",
      tableSpacing: string,
      tableTheme: string,
    } | null,
    username: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type DeleteWorkingContractMutationVariables = {
  condition?: ModelWorkingContractConditionInput | null,
  input: DeleteWorkingContractInput,
};

export type DeleteWorkingContractMutation = {
  deleteWorkingContract?:  {
    __typename: "WorkingContract",
    createdAt: string,
    description?: string | null,
    employmentType?:  {
      __typename: "EmploymentType",
      createdAt: string,
      employmentTypeIsActive: boolean,
      employmentTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    employmentTypeID?: string | null,
    hasTrialPeriod: boolean,
    id: string,
    jobTitleType?:  {
      __typename: "JobTitleType",
      JobTitleTypeIsActive: boolean,
      JobTitleTypeLabel: string,
      createdAt: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    jobTitleTypeID?: string | null,
    maxWorkingHoursPerWeek?: number | null,
    maxWorkingHoursPerYear?: number | null,
    owner?: string | null,
    salaryAmount?: number | null,
    salaryCurrency?: string | null,
    salaryPaymentFrequency?: SalaryPaymentFrequency | null,
    trialPeriodEndDate?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
    workingContractEndDate?: string | null,
    workingContractName: string,
    workingContractStartDate?: string | null,
    workingContractStatus: WorkingContractStatus,
    workingHoursPerPeriod?: number | null,
    workingHoursPeriodType?: WorkingHoursPeriodType | null,
    workingTimeMode?: WorkingTimeMode | null,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelID?: string | null,
  } | null,
};

export type DeleteWorkingTimeModelMutationVariables = {
  condition?: ModelWorkingTimeModelConditionInput | null,
  input: DeleteWorkingTimeModelInput,
};

export type DeleteWorkingTimeModelMutation = {
  deleteWorkingTimeModel?:  {
    __typename: "WorkingTimeModel",
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelIsActive: boolean,
    workingTimeModelName: string,
  } | null,
};

export type DeleteWorkingTimeModelDayMutationVariables = {
  condition?: ModelWorkingTimeModelDayConditionInput | null,
  input: DeleteWorkingTimeModelDayInput,
};

export type DeleteWorkingTimeModelDayMutation = {
  deleteWorkingTimeModelDay?:  {
    __typename: "WorkingTimeModelDay",
    createdAt: string,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    updatedAt: string,
    weekday: Weekday,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelID: string,
  } | null,
};

export type DeleteWorkingTimeModelDayActivityEntryMutationVariables = {
  condition?: ModelWorkingTimeModelDayActivityEntryConditionInput | null,
  input: DeleteWorkingTimeModelDayActivityEntryInput,
};

export type DeleteWorkingTimeModelDayActivityEntryMutation = {
  deleteWorkingTimeModelDayActivityEntry?:  {
    __typename: "WorkingTimeModelDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityType?:  {
      __typename: "LocationActivityType",
      activityTypeBillable: boolean,
      activityTypeIsActive: boolean,
      activityTypeLabel: string,
      createdAt: string,
      id: string,
      locationID: string,
      owner?: string | null,
      showCommentTextarea: boolean,
      showTaskSelectField: boolean,
      updatedAt: string,
    } | null,
    locationActivityTypeID: string,
    owner?: string | null,
    requestedActivityClockEndTime?: string | null,
    requestedActivityClockStartTime?: string | null,
    requestedActivityDuration?: string | null,
    updatedAt: string,
    workingTimeModelDay?:  {
      __typename: "WorkingTimeModelDay",
      createdAt: string,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
      weekday: Weekday,
      workingTimeModelID: string,
    } | null,
    workingTimeModelDayID: string,
    workingTimeModelType: WorkingTimeModelType,
  } | null,
};

export type UpdateEmploymentTypeMutationVariables = {
  condition?: ModelEmploymentTypeConditionInput | null,
  input: UpdateEmploymentTypeInput,
};

export type UpdateEmploymentTypeMutation = {
  updateEmploymentType?:  {
    __typename: "EmploymentType",
    createdAt: string,
    employmentTypeIsActive: boolean,
    employmentTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type UpdateGenderTypeMutationVariables = {
  condition?: ModelGenderTypeConditionInput | null,
  input: UpdateGenderTypeInput,
};

export type UpdateGenderTypeMutation = {
  updateGenderType?:  {
    __typename: "GenderType",
    createdAt: string,
    genderTypeIsActive: boolean,
    genderTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type UpdateJobTitleTypeMutationVariables = {
  condition?: ModelJobTitleTypeConditionInput | null,
  input: UpdateJobTitleTypeInput,
};

export type UpdateJobTitleTypeMutation = {
  updateJobTitleType?:  {
    __typename: "JobTitleType",
    JobTitleTypeIsActive: boolean,
    JobTitleTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type UpdateLocationMutationVariables = {
  condition?: ModelLocationConditionInput | null,
  input: UpdateLocationInput,
};

export type UpdateLocationMutation = {
  updateLocation?:  {
    __typename: "Location",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    automaticWorkingTimeApproval?: boolean | null,
    contactPersonFirstName?: string | null,
    contactPersonLastName?: string | null,
    createdAt: string,
    description?: string | null,
    email?: string | null,
    id: string,
    isHeadquarter?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    legalForm?: string | null,
    legalName?: string | null,
    locationActivityTasks?:  {
      __typename: "ModelLocationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    locationActivityTypes?:  {
      __typename: "ModelLocationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    locationDayCategories?:  {
      __typename: "ModelLocationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    locationIsActive: boolean,
    locationName: string,
    managingDirectorFirstName?: string | null,
    managingDirectorLastName?: string | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    registrationNumber?: string | null,
    showDayCommentField?: boolean | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    vatID?: string | null,
    website?: string | null,
  } | null,
};

export type UpdateLocationActivityTaskMutationVariables = {
  condition?: ModelLocationActivityTaskConditionInput | null,
  input: UpdateLocationActivityTaskInput,
};

export type UpdateLocationActivityTaskMutation = {
  updateLocationActivityTask?:  {
    __typename: "LocationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type UpdateLocationActivityTypeMutationVariables = {
  condition?: ModelLocationActivityTypeConditionInput | null,
  input: UpdateLocationActivityTypeInput,
};

export type UpdateLocationActivityTypeMutation = {
  updateLocationActivityType?:  {
    __typename: "LocationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type UpdateLocationDayCategoryMutationVariables = {
  condition?: ModelLocationDayCategoryConditionInput | null,
  input: UpdateLocationDayCategoryInput,
};

export type UpdateLocationDayCategoryMutation = {
  updateLocationDayCategory?:  {
    __typename: "LocationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayEntries?:  {
      __typename: "ModelTimesheetDayEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type UpdateLocationUserMutationVariables = {
  condition?: ModelLocationUserConditionInput | null,
  input: UpdateLocationUserInput,
};

export type UpdateLocationUserMutation = {
  updateLocationUser?:  {
    __typename: "LocationUser",
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
  } | null,
};

export type UpdateOrganisationMutationVariables = {
  condition?: ModelOrganisationConditionInput | null,
  input: UpdateOrganisationInput,
};

export type UpdateOrganisationMutation = {
  updateOrganisation?:  {
    __typename: "Organisation",
    automaticWorkingTimeApproval: boolean,
    createdAt: string,
    currency: string,
    description?: string | null,
    employmentTypes?:  {
      __typename: "ModelEmploymentTypeConnection",
      nextToken?: string | null,
    } | null,
    genderTypes?:  {
      __typename: "ModelGenderTypeConnection",
      nextToken?: string | null,
    } | null,
    headquarterLocation?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    headquarterLocationID?: string | null,
    id: string,
    industry: string,
    jobTitleTypes?:  {
      __typename: "ModelJobTitleTypeConnection",
      nextToken?: string | null,
    } | null,
    language: string,
    locations?:  {
      __typename: "ModelLocationConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTasks?:  {
      __typename: "ModelOrganisationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTypes?:  {
      __typename: "ModelOrganisationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    organisationDayCategories?:  {
      __typename: "ModelOrganisationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    organisationName: string,
    owner?: string | null,
    showDayCommentField: boolean,
    timeFormat: TimeFormat,
    timezone: string,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
    weekConfig: WeekConfig,
    workingTimeModels?:  {
      __typename: "ModelWorkingTimeModelConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type UpdateOrganisationActivityTaskMutationVariables = {
  condition?: ModelOrganisationActivityTaskConditionInput | null,
  input: UpdateOrganisationActivityTaskInput,
};

export type UpdateOrganisationActivityTaskMutation = {
  updateOrganisationActivityTask?:  {
    __typename: "OrganisationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type UpdateOrganisationActivityTypeMutationVariables = {
  condition?: ModelOrganisationActivityTypeConditionInput | null,
  input: UpdateOrganisationActivityTypeInput,
};

export type UpdateOrganisationActivityTypeMutation = {
  updateOrganisationActivityType?:  {
    __typename: "OrganisationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
  } | null,
};

export type UpdateOrganisationDayCategoryMutationVariables = {
  condition?: ModelOrganisationDayCategoryConditionInput | null,
  input: UpdateOrganisationDayCategoryInput,
};

export type UpdateOrganisationDayCategoryMutation = {
  updateOrganisationDayCategory?:  {
    __typename: "OrganisationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type UpdateTimesheetDayActivityEntryMutationVariables = {
  condition?: ModelTimesheetDayActivityEntryConditionInput | null,
  input: UpdateTimesheetDayActivityEntryInput,
};

export type UpdateTimesheetDayActivityEntryMutation = {
  updateTimesheetDayActivityEntry?:  {
    __typename: "TimesheetDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityTask?:  {
      __typename: "LocationActivityTask",
      activityTaskName: string,
      createdAt: string,
      description?: string | null,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationActivityTaskID: string,
    owner?: string | null,
    recordedActivityClockEndTime?: string | null,
    recordedActivityClockStartTime?: string | null,
    recordedDevice?: DeviceType | null,
    sameActivityOrder: number,
    timesheetDayEntry?:  {
      __typename: "TimesheetDayEntry",
      createdAt: string,
      dayDate: string,
      dayEntryStatus: DayEntryStatus,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    timesheetDayEntryID: string,
    updatedAt: string,
  } | null,
};

export type UpdateTimesheetDayEntryMutationVariables = {
  condition?: ModelTimesheetDayEntryConditionInput | null,
  input: UpdateTimesheetDayEntryInput,
};

export type UpdateTimesheetDayEntryMutation = {
  updateTimesheetDayEntry?:  {
    __typename: "TimesheetDayEntry",
    createdAt: string,
    dayDate: string,
    dayEntryStatus: DayEntryStatus,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type UpdateUserMutationVariables = {
  condition?: ModelUserConditionInput | null,
  input: UpdateUserInput,
};

export type UpdateUserMutation = {
  updateUser?:  {
    __typename: "User",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    avatar?:  {
      __typename: "S3Resource",
      bucket: string,
      extension: string,
      fromDatabase: boolean,
      isSafeSearch: boolean,
      key: string,
      preview: string,
      processing: boolean,
      region: string,
      s3ResourceID: string,
      safeSearchRequestSuccess: boolean,
      size: number,
      type: string,
      uploadStatus: boolean,
      uploading: boolean,
    } | null,
    birthday?: string | null,
    cognitoID: string,
    cognitoUser?:  {
      __typename: "CognitoUser",
      createDate: string,
      customUsername: string,
      email: string,
      emailVerified: boolean,
      enabled: boolean,
      fax: string,
      firstName: string,
      group: string,
      lastName: string,
      phone: string,
      salutation: string,
      userID: string,
      userSUB: string,
      userStatus: string,
      username: string,
    } | null,
    cognitoUserGroup?:  {
      __typename: "CognitoUserGroup",
      CreationDate: string,
      Description: string,
      GroupName: string,
      LastModifiedDate: string,
      Precedence: number,
      UserPoolId: string,
    } | null,
    createdAt: string,
    emailPrivate?: string | null,
    emailWork: string,
    firstName: string,
    genderType?:  {
      __typename: "GenderType",
      createdAt: string,
      genderTypeIsActive: boolean,
      genderTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    genderTypeID?: string | null,
    id: string,
    isUserActive: boolean,
    lastActive: number,
    lastName: string,
    locations?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    timeFormat?: TimeFormat | null,
    updatedAt: string,
    userSettings?:  {
      __typename: "UserSettings",
      tableSpacing: string,
      tableTheme: string,
    } | null,
    username: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type UpdateWorkingContractMutationVariables = {
  condition?: ModelWorkingContractConditionInput | null,
  input: UpdateWorkingContractInput,
};

export type UpdateWorkingContractMutation = {
  updateWorkingContract?:  {
    __typename: "WorkingContract",
    createdAt: string,
    description?: string | null,
    employmentType?:  {
      __typename: "EmploymentType",
      createdAt: string,
      employmentTypeIsActive: boolean,
      employmentTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    employmentTypeID?: string | null,
    hasTrialPeriod: boolean,
    id: string,
    jobTitleType?:  {
      __typename: "JobTitleType",
      JobTitleTypeIsActive: boolean,
      JobTitleTypeLabel: string,
      createdAt: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    jobTitleTypeID?: string | null,
    maxWorkingHoursPerWeek?: number | null,
    maxWorkingHoursPerYear?: number | null,
    owner?: string | null,
    salaryAmount?: number | null,
    salaryCurrency?: string | null,
    salaryPaymentFrequency?: SalaryPaymentFrequency | null,
    trialPeriodEndDate?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
    workingContractEndDate?: string | null,
    workingContractName: string,
    workingContractStartDate?: string | null,
    workingContractStatus: WorkingContractStatus,
    workingHoursPerPeriod?: number | null,
    workingHoursPeriodType?: WorkingHoursPeriodType | null,
    workingTimeMode?: WorkingTimeMode | null,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelID?: string | null,
  } | null,
};

export type UpdateWorkingTimeModelMutationVariables = {
  condition?: ModelWorkingTimeModelConditionInput | null,
  input: UpdateWorkingTimeModelInput,
};

export type UpdateWorkingTimeModelMutation = {
  updateWorkingTimeModel?:  {
    __typename: "WorkingTimeModel",
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelIsActive: boolean,
    workingTimeModelName: string,
  } | null,
};

export type UpdateWorkingTimeModelDayMutationVariables = {
  condition?: ModelWorkingTimeModelDayConditionInput | null,
  input: UpdateWorkingTimeModelDayInput,
};

export type UpdateWorkingTimeModelDayMutation = {
  updateWorkingTimeModelDay?:  {
    __typename: "WorkingTimeModelDay",
    createdAt: string,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    updatedAt: string,
    weekday: Weekday,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelID: string,
  } | null,
};

export type UpdateWorkingTimeModelDayActivityEntryMutationVariables = {
  condition?: ModelWorkingTimeModelDayActivityEntryConditionInput | null,
  input: UpdateWorkingTimeModelDayActivityEntryInput,
};

export type UpdateWorkingTimeModelDayActivityEntryMutation = {
  updateWorkingTimeModelDayActivityEntry?:  {
    __typename: "WorkingTimeModelDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityType?:  {
      __typename: "LocationActivityType",
      activityTypeBillable: boolean,
      activityTypeIsActive: boolean,
      activityTypeLabel: string,
      createdAt: string,
      id: string,
      locationID: string,
      owner?: string | null,
      showCommentTextarea: boolean,
      showTaskSelectField: boolean,
      updatedAt: string,
    } | null,
    locationActivityTypeID: string,
    owner?: string | null,
    requestedActivityClockEndTime?: string | null,
    requestedActivityClockStartTime?: string | null,
    requestedActivityDuration?: string | null,
    updatedAt: string,
    workingTimeModelDay?:  {
      __typename: "WorkingTimeModelDay",
      createdAt: string,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
      weekday: Weekday,
      workingTimeModelID: string,
    } | null,
    workingTimeModelDayID: string,
    workingTimeModelType: WorkingTimeModelType,
  } | null,
};

export type OnCreateEmploymentTypeSubscriptionVariables = {
  filter?: ModelSubscriptionEmploymentTypeFilterInput | null,
  owner?: string | null,
};

export type OnCreateEmploymentTypeSubscription = {
  onCreateEmploymentType?:  {
    __typename: "EmploymentType",
    createdAt: string,
    employmentTypeIsActive: boolean,
    employmentTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnCreateGenderTypeSubscriptionVariables = {
  filter?: ModelSubscriptionGenderTypeFilterInput | null,
  owner?: string | null,
};

export type OnCreateGenderTypeSubscription = {
  onCreateGenderType?:  {
    __typename: "GenderType",
    createdAt: string,
    genderTypeIsActive: boolean,
    genderTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnCreateJobTitleTypeSubscriptionVariables = {
  filter?: ModelSubscriptionJobTitleTypeFilterInput | null,
  owner?: string | null,
};

export type OnCreateJobTitleTypeSubscription = {
  onCreateJobTitleType?:  {
    __typename: "JobTitleType",
    JobTitleTypeIsActive: boolean,
    JobTitleTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnCreateLocationSubscriptionVariables = {
  filter?: ModelSubscriptionLocationFilterInput | null,
  owner?: string | null,
};

export type OnCreateLocationSubscription = {
  onCreateLocation?:  {
    __typename: "Location",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    automaticWorkingTimeApproval?: boolean | null,
    contactPersonFirstName?: string | null,
    contactPersonLastName?: string | null,
    createdAt: string,
    description?: string | null,
    email?: string | null,
    id: string,
    isHeadquarter?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    legalForm?: string | null,
    legalName?: string | null,
    locationActivityTasks?:  {
      __typename: "ModelLocationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    locationActivityTypes?:  {
      __typename: "ModelLocationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    locationDayCategories?:  {
      __typename: "ModelLocationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    locationIsActive: boolean,
    locationName: string,
    managingDirectorFirstName?: string | null,
    managingDirectorLastName?: string | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    registrationNumber?: string | null,
    showDayCommentField?: boolean | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    vatID?: string | null,
    website?: string | null,
  } | null,
};

export type OnCreateLocationActivityTaskSubscriptionVariables = {
  filter?: ModelSubscriptionLocationActivityTaskFilterInput | null,
  owner?: string | null,
};

export type OnCreateLocationActivityTaskSubscription = {
  onCreateLocationActivityTask?:  {
    __typename: "LocationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type OnCreateLocationActivityTypeSubscriptionVariables = {
  filter?: ModelSubscriptionLocationActivityTypeFilterInput | null,
  owner?: string | null,
};

export type OnCreateLocationActivityTypeSubscription = {
  onCreateLocationActivityType?:  {
    __typename: "LocationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnCreateLocationDayCategorySubscriptionVariables = {
  filter?: ModelSubscriptionLocationDayCategoryFilterInput | null,
  owner?: string | null,
};

export type OnCreateLocationDayCategorySubscription = {
  onCreateLocationDayCategory?:  {
    __typename: "LocationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayEntries?:  {
      __typename: "ModelTimesheetDayEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnCreateLocationUserSubscriptionVariables = {
  filter?: ModelSubscriptionLocationUserFilterInput | null,
  owner?: string | null,
};

export type OnCreateLocationUserSubscription = {
  onCreateLocationUser?:  {
    __typename: "LocationUser",
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
  } | null,
};

export type OnCreateOrganisationSubscriptionVariables = {
  filter?: ModelSubscriptionOrganisationFilterInput | null,
  owner?: string | null,
};

export type OnCreateOrganisationSubscription = {
  onCreateOrganisation?:  {
    __typename: "Organisation",
    automaticWorkingTimeApproval: boolean,
    createdAt: string,
    currency: string,
    description?: string | null,
    employmentTypes?:  {
      __typename: "ModelEmploymentTypeConnection",
      nextToken?: string | null,
    } | null,
    genderTypes?:  {
      __typename: "ModelGenderTypeConnection",
      nextToken?: string | null,
    } | null,
    headquarterLocation?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    headquarterLocationID?: string | null,
    id: string,
    industry: string,
    jobTitleTypes?:  {
      __typename: "ModelJobTitleTypeConnection",
      nextToken?: string | null,
    } | null,
    language: string,
    locations?:  {
      __typename: "ModelLocationConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTasks?:  {
      __typename: "ModelOrganisationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTypes?:  {
      __typename: "ModelOrganisationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    organisationDayCategories?:  {
      __typename: "ModelOrganisationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    organisationName: string,
    owner?: string | null,
    showDayCommentField: boolean,
    timeFormat: TimeFormat,
    timezone: string,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
    weekConfig: WeekConfig,
    workingTimeModels?:  {
      __typename: "ModelWorkingTimeModelConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnCreateOrganisationActivityTaskSubscriptionVariables = {
  filter?: ModelSubscriptionOrganisationActivityTaskFilterInput | null,
  owner?: string | null,
};

export type OnCreateOrganisationActivityTaskSubscription = {
  onCreateOrganisationActivityTask?:  {
    __typename: "OrganisationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type OnCreateOrganisationActivityTypeSubscriptionVariables = {
  filter?: ModelSubscriptionOrganisationActivityTypeFilterInput | null,
  owner?: string | null,
};

export type OnCreateOrganisationActivityTypeSubscription = {
  onCreateOrganisationActivityType?:  {
    __typename: "OrganisationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
  } | null,
};

export type OnCreateOrganisationDayCategorySubscriptionVariables = {
  filter?: ModelSubscriptionOrganisationDayCategoryFilterInput | null,
  owner?: string | null,
};

export type OnCreateOrganisationDayCategorySubscription = {
  onCreateOrganisationDayCategory?:  {
    __typename: "OrganisationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type OnCreateTimesheetDayActivityEntrySubscriptionVariables = {
  filter?: ModelSubscriptionTimesheetDayActivityEntryFilterInput | null,
  owner?: string | null,
};

export type OnCreateTimesheetDayActivityEntrySubscription = {
  onCreateTimesheetDayActivityEntry?:  {
    __typename: "TimesheetDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityTask?:  {
      __typename: "LocationActivityTask",
      activityTaskName: string,
      createdAt: string,
      description?: string | null,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationActivityTaskID: string,
    owner?: string | null,
    recordedActivityClockEndTime?: string | null,
    recordedActivityClockStartTime?: string | null,
    recordedDevice?: DeviceType | null,
    sameActivityOrder: number,
    timesheetDayEntry?:  {
      __typename: "TimesheetDayEntry",
      createdAt: string,
      dayDate: string,
      dayEntryStatus: DayEntryStatus,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    timesheetDayEntryID: string,
    updatedAt: string,
  } | null,
};

export type OnCreateTimesheetDayEntrySubscriptionVariables = {
  filter?: ModelSubscriptionTimesheetDayEntryFilterInput | null,
  owner?: string | null,
};

export type OnCreateTimesheetDayEntrySubscription = {
  onCreateTimesheetDayEntry?:  {
    __typename: "TimesheetDayEntry",
    createdAt: string,
    dayDate: string,
    dayEntryStatus: DayEntryStatus,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type OnCreateUserSubscriptionVariables = {
  filter?: ModelSubscriptionUserFilterInput | null,
  owner?: string | null,
};

export type OnCreateUserSubscription = {
  onCreateUser?:  {
    __typename: "User",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    avatar?:  {
      __typename: "S3Resource",
      bucket: string,
      extension: string,
      fromDatabase: boolean,
      isSafeSearch: boolean,
      key: string,
      preview: string,
      processing: boolean,
      region: string,
      s3ResourceID: string,
      safeSearchRequestSuccess: boolean,
      size: number,
      type: string,
      uploadStatus: boolean,
      uploading: boolean,
    } | null,
    birthday?: string | null,
    cognitoID: string,
    cognitoUser?:  {
      __typename: "CognitoUser",
      createDate: string,
      customUsername: string,
      email: string,
      emailVerified: boolean,
      enabled: boolean,
      fax: string,
      firstName: string,
      group: string,
      lastName: string,
      phone: string,
      salutation: string,
      userID: string,
      userSUB: string,
      userStatus: string,
      username: string,
    } | null,
    cognitoUserGroup?:  {
      __typename: "CognitoUserGroup",
      CreationDate: string,
      Description: string,
      GroupName: string,
      LastModifiedDate: string,
      Precedence: number,
      UserPoolId: string,
    } | null,
    createdAt: string,
    emailPrivate?: string | null,
    emailWork: string,
    firstName: string,
    genderType?:  {
      __typename: "GenderType",
      createdAt: string,
      genderTypeIsActive: boolean,
      genderTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    genderTypeID?: string | null,
    id: string,
    isUserActive: boolean,
    lastActive: number,
    lastName: string,
    locations?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    timeFormat?: TimeFormat | null,
    updatedAt: string,
    userSettings?:  {
      __typename: "UserSettings",
      tableSpacing: string,
      tableTheme: string,
    } | null,
    username: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnCreateWorkingContractSubscriptionVariables = {
  filter?: ModelSubscriptionWorkingContractFilterInput | null,
  owner?: string | null,
};

export type OnCreateWorkingContractSubscription = {
  onCreateWorkingContract?:  {
    __typename: "WorkingContract",
    createdAt: string,
    description?: string | null,
    employmentType?:  {
      __typename: "EmploymentType",
      createdAt: string,
      employmentTypeIsActive: boolean,
      employmentTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    employmentTypeID?: string | null,
    hasTrialPeriod: boolean,
    id: string,
    jobTitleType?:  {
      __typename: "JobTitleType",
      JobTitleTypeIsActive: boolean,
      JobTitleTypeLabel: string,
      createdAt: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    jobTitleTypeID?: string | null,
    maxWorkingHoursPerWeek?: number | null,
    maxWorkingHoursPerYear?: number | null,
    owner?: string | null,
    salaryAmount?: number | null,
    salaryCurrency?: string | null,
    salaryPaymentFrequency?: SalaryPaymentFrequency | null,
    trialPeriodEndDate?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
    workingContractEndDate?: string | null,
    workingContractName: string,
    workingContractStartDate?: string | null,
    workingContractStatus: WorkingContractStatus,
    workingHoursPerPeriod?: number | null,
    workingHoursPeriodType?: WorkingHoursPeriodType | null,
    workingTimeMode?: WorkingTimeMode | null,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelID?: string | null,
  } | null,
};

export type OnCreateWorkingTimeModelSubscriptionVariables = {
  filter?: ModelSubscriptionWorkingTimeModelFilterInput | null,
  owner?: string | null,
};

export type OnCreateWorkingTimeModelSubscription = {
  onCreateWorkingTimeModel?:  {
    __typename: "WorkingTimeModel",
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelIsActive: boolean,
    workingTimeModelName: string,
  } | null,
};

export type OnCreateWorkingTimeModelDaySubscriptionVariables = {
  filter?: ModelSubscriptionWorkingTimeModelDayFilterInput | null,
  owner?: string | null,
};

export type OnCreateWorkingTimeModelDaySubscription = {
  onCreateWorkingTimeModelDay?:  {
    __typename: "WorkingTimeModelDay",
    createdAt: string,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    updatedAt: string,
    weekday: Weekday,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelID: string,
  } | null,
};

export type OnCreateWorkingTimeModelDayActivityEntrySubscriptionVariables = {
  filter?: ModelSubscriptionWorkingTimeModelDayActivityEntryFilterInput | null,
  owner?: string | null,
};

export type OnCreateWorkingTimeModelDayActivityEntrySubscription = {
  onCreateWorkingTimeModelDayActivityEntry?:  {
    __typename: "WorkingTimeModelDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityType?:  {
      __typename: "LocationActivityType",
      activityTypeBillable: boolean,
      activityTypeIsActive: boolean,
      activityTypeLabel: string,
      createdAt: string,
      id: string,
      locationID: string,
      owner?: string | null,
      showCommentTextarea: boolean,
      showTaskSelectField: boolean,
      updatedAt: string,
    } | null,
    locationActivityTypeID: string,
    owner?: string | null,
    requestedActivityClockEndTime?: string | null,
    requestedActivityClockStartTime?: string | null,
    requestedActivityDuration?: string | null,
    updatedAt: string,
    workingTimeModelDay?:  {
      __typename: "WorkingTimeModelDay",
      createdAt: string,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
      weekday: Weekday,
      workingTimeModelID: string,
    } | null,
    workingTimeModelDayID: string,
    workingTimeModelType: WorkingTimeModelType,
  } | null,
};

export type OnDeleteEmploymentTypeSubscriptionVariables = {
  filter?: ModelSubscriptionEmploymentTypeFilterInput | null,
  owner?: string | null,
};

export type OnDeleteEmploymentTypeSubscription = {
  onDeleteEmploymentType?:  {
    __typename: "EmploymentType",
    createdAt: string,
    employmentTypeIsActive: boolean,
    employmentTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnDeleteGenderTypeSubscriptionVariables = {
  filter?: ModelSubscriptionGenderTypeFilterInput | null,
  owner?: string | null,
};

export type OnDeleteGenderTypeSubscription = {
  onDeleteGenderType?:  {
    __typename: "GenderType",
    createdAt: string,
    genderTypeIsActive: boolean,
    genderTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnDeleteJobTitleTypeSubscriptionVariables = {
  filter?: ModelSubscriptionJobTitleTypeFilterInput | null,
  owner?: string | null,
};

export type OnDeleteJobTitleTypeSubscription = {
  onDeleteJobTitleType?:  {
    __typename: "JobTitleType",
    JobTitleTypeIsActive: boolean,
    JobTitleTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnDeleteLocationSubscriptionVariables = {
  filter?: ModelSubscriptionLocationFilterInput | null,
  owner?: string | null,
};

export type OnDeleteLocationSubscription = {
  onDeleteLocation?:  {
    __typename: "Location",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    automaticWorkingTimeApproval?: boolean | null,
    contactPersonFirstName?: string | null,
    contactPersonLastName?: string | null,
    createdAt: string,
    description?: string | null,
    email?: string | null,
    id: string,
    isHeadquarter?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    legalForm?: string | null,
    legalName?: string | null,
    locationActivityTasks?:  {
      __typename: "ModelLocationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    locationActivityTypes?:  {
      __typename: "ModelLocationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    locationDayCategories?:  {
      __typename: "ModelLocationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    locationIsActive: boolean,
    locationName: string,
    managingDirectorFirstName?: string | null,
    managingDirectorLastName?: string | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    registrationNumber?: string | null,
    showDayCommentField?: boolean | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    vatID?: string | null,
    website?: string | null,
  } | null,
};

export type OnDeleteLocationActivityTaskSubscriptionVariables = {
  filter?: ModelSubscriptionLocationActivityTaskFilterInput | null,
  owner?: string | null,
};

export type OnDeleteLocationActivityTaskSubscription = {
  onDeleteLocationActivityTask?:  {
    __typename: "LocationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteLocationActivityTypeSubscriptionVariables = {
  filter?: ModelSubscriptionLocationActivityTypeFilterInput | null,
  owner?: string | null,
};

export type OnDeleteLocationActivityTypeSubscription = {
  onDeleteLocationActivityType?:  {
    __typename: "LocationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnDeleteLocationDayCategorySubscriptionVariables = {
  filter?: ModelSubscriptionLocationDayCategoryFilterInput | null,
  owner?: string | null,
};

export type OnDeleteLocationDayCategorySubscription = {
  onDeleteLocationDayCategory?:  {
    __typename: "LocationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayEntries?:  {
      __typename: "ModelTimesheetDayEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnDeleteLocationUserSubscriptionVariables = {
  filter?: ModelSubscriptionLocationUserFilterInput | null,
  owner?: string | null,
};

export type OnDeleteLocationUserSubscription = {
  onDeleteLocationUser?:  {
    __typename: "LocationUser",
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
  } | null,
};

export type OnDeleteOrganisationSubscriptionVariables = {
  filter?: ModelSubscriptionOrganisationFilterInput | null,
  owner?: string | null,
};

export type OnDeleteOrganisationSubscription = {
  onDeleteOrganisation?:  {
    __typename: "Organisation",
    automaticWorkingTimeApproval: boolean,
    createdAt: string,
    currency: string,
    description?: string | null,
    employmentTypes?:  {
      __typename: "ModelEmploymentTypeConnection",
      nextToken?: string | null,
    } | null,
    genderTypes?:  {
      __typename: "ModelGenderTypeConnection",
      nextToken?: string | null,
    } | null,
    headquarterLocation?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    headquarterLocationID?: string | null,
    id: string,
    industry: string,
    jobTitleTypes?:  {
      __typename: "ModelJobTitleTypeConnection",
      nextToken?: string | null,
    } | null,
    language: string,
    locations?:  {
      __typename: "ModelLocationConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTasks?:  {
      __typename: "ModelOrganisationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTypes?:  {
      __typename: "ModelOrganisationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    organisationDayCategories?:  {
      __typename: "ModelOrganisationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    organisationName: string,
    owner?: string | null,
    showDayCommentField: boolean,
    timeFormat: TimeFormat,
    timezone: string,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
    weekConfig: WeekConfig,
    workingTimeModels?:  {
      __typename: "ModelWorkingTimeModelConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnDeleteOrganisationActivityTaskSubscriptionVariables = {
  filter?: ModelSubscriptionOrganisationActivityTaskFilterInput | null,
  owner?: string | null,
};

export type OnDeleteOrganisationActivityTaskSubscription = {
  onDeleteOrganisationActivityTask?:  {
    __typename: "OrganisationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteOrganisationActivityTypeSubscriptionVariables = {
  filter?: ModelSubscriptionOrganisationActivityTypeFilterInput | null,
  owner?: string | null,
};

export type OnDeleteOrganisationActivityTypeSubscription = {
  onDeleteOrganisationActivityType?:  {
    __typename: "OrganisationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
  } | null,
};

export type OnDeleteOrganisationDayCategorySubscriptionVariables = {
  filter?: ModelSubscriptionOrganisationDayCategoryFilterInput | null,
  owner?: string | null,
};

export type OnDeleteOrganisationDayCategorySubscription = {
  onDeleteOrganisationDayCategory?:  {
    __typename: "OrganisationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteTimesheetDayActivityEntrySubscriptionVariables = {
  filter?: ModelSubscriptionTimesheetDayActivityEntryFilterInput | null,
  owner?: string | null,
};

export type OnDeleteTimesheetDayActivityEntrySubscription = {
  onDeleteTimesheetDayActivityEntry?:  {
    __typename: "TimesheetDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityTask?:  {
      __typename: "LocationActivityTask",
      activityTaskName: string,
      createdAt: string,
      description?: string | null,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationActivityTaskID: string,
    owner?: string | null,
    recordedActivityClockEndTime?: string | null,
    recordedActivityClockStartTime?: string | null,
    recordedDevice?: DeviceType | null,
    sameActivityOrder: number,
    timesheetDayEntry?:  {
      __typename: "TimesheetDayEntry",
      createdAt: string,
      dayDate: string,
      dayEntryStatus: DayEntryStatus,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    timesheetDayEntryID: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteTimesheetDayEntrySubscriptionVariables = {
  filter?: ModelSubscriptionTimesheetDayEntryFilterInput | null,
  owner?: string | null,
};

export type OnDeleteTimesheetDayEntrySubscription = {
  onDeleteTimesheetDayEntry?:  {
    __typename: "TimesheetDayEntry",
    createdAt: string,
    dayDate: string,
    dayEntryStatus: DayEntryStatus,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type OnDeleteUserSubscriptionVariables = {
  filter?: ModelSubscriptionUserFilterInput | null,
  owner?: string | null,
};

export type OnDeleteUserSubscription = {
  onDeleteUser?:  {
    __typename: "User",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    avatar?:  {
      __typename: "S3Resource",
      bucket: string,
      extension: string,
      fromDatabase: boolean,
      isSafeSearch: boolean,
      key: string,
      preview: string,
      processing: boolean,
      region: string,
      s3ResourceID: string,
      safeSearchRequestSuccess: boolean,
      size: number,
      type: string,
      uploadStatus: boolean,
      uploading: boolean,
    } | null,
    birthday?: string | null,
    cognitoID: string,
    cognitoUser?:  {
      __typename: "CognitoUser",
      createDate: string,
      customUsername: string,
      email: string,
      emailVerified: boolean,
      enabled: boolean,
      fax: string,
      firstName: string,
      group: string,
      lastName: string,
      phone: string,
      salutation: string,
      userID: string,
      userSUB: string,
      userStatus: string,
      username: string,
    } | null,
    cognitoUserGroup?:  {
      __typename: "CognitoUserGroup",
      CreationDate: string,
      Description: string,
      GroupName: string,
      LastModifiedDate: string,
      Precedence: number,
      UserPoolId: string,
    } | null,
    createdAt: string,
    emailPrivate?: string | null,
    emailWork: string,
    firstName: string,
    genderType?:  {
      __typename: "GenderType",
      createdAt: string,
      genderTypeIsActive: boolean,
      genderTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    genderTypeID?: string | null,
    id: string,
    isUserActive: boolean,
    lastActive: number,
    lastName: string,
    locations?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    timeFormat?: TimeFormat | null,
    updatedAt: string,
    userSettings?:  {
      __typename: "UserSettings",
      tableSpacing: string,
      tableTheme: string,
    } | null,
    username: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnDeleteWorkingContractSubscriptionVariables = {
  filter?: ModelSubscriptionWorkingContractFilterInput | null,
  owner?: string | null,
};

export type OnDeleteWorkingContractSubscription = {
  onDeleteWorkingContract?:  {
    __typename: "WorkingContract",
    createdAt: string,
    description?: string | null,
    employmentType?:  {
      __typename: "EmploymentType",
      createdAt: string,
      employmentTypeIsActive: boolean,
      employmentTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    employmentTypeID?: string | null,
    hasTrialPeriod: boolean,
    id: string,
    jobTitleType?:  {
      __typename: "JobTitleType",
      JobTitleTypeIsActive: boolean,
      JobTitleTypeLabel: string,
      createdAt: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    jobTitleTypeID?: string | null,
    maxWorkingHoursPerWeek?: number | null,
    maxWorkingHoursPerYear?: number | null,
    owner?: string | null,
    salaryAmount?: number | null,
    salaryCurrency?: string | null,
    salaryPaymentFrequency?: SalaryPaymentFrequency | null,
    trialPeriodEndDate?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
    workingContractEndDate?: string | null,
    workingContractName: string,
    workingContractStartDate?: string | null,
    workingContractStatus: WorkingContractStatus,
    workingHoursPerPeriod?: number | null,
    workingHoursPeriodType?: WorkingHoursPeriodType | null,
    workingTimeMode?: WorkingTimeMode | null,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelID?: string | null,
  } | null,
};

export type OnDeleteWorkingTimeModelSubscriptionVariables = {
  filter?: ModelSubscriptionWorkingTimeModelFilterInput | null,
  owner?: string | null,
};

export type OnDeleteWorkingTimeModelSubscription = {
  onDeleteWorkingTimeModel?:  {
    __typename: "WorkingTimeModel",
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelIsActive: boolean,
    workingTimeModelName: string,
  } | null,
};

export type OnDeleteWorkingTimeModelDaySubscriptionVariables = {
  filter?: ModelSubscriptionWorkingTimeModelDayFilterInput | null,
  owner?: string | null,
};

export type OnDeleteWorkingTimeModelDaySubscription = {
  onDeleteWorkingTimeModelDay?:  {
    __typename: "WorkingTimeModelDay",
    createdAt: string,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    updatedAt: string,
    weekday: Weekday,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelID: string,
  } | null,
};

export type OnDeleteWorkingTimeModelDayActivityEntrySubscriptionVariables = {
  filter?: ModelSubscriptionWorkingTimeModelDayActivityEntryFilterInput | null,
  owner?: string | null,
};

export type OnDeleteWorkingTimeModelDayActivityEntrySubscription = {
  onDeleteWorkingTimeModelDayActivityEntry?:  {
    __typename: "WorkingTimeModelDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityType?:  {
      __typename: "LocationActivityType",
      activityTypeBillable: boolean,
      activityTypeIsActive: boolean,
      activityTypeLabel: string,
      createdAt: string,
      id: string,
      locationID: string,
      owner?: string | null,
      showCommentTextarea: boolean,
      showTaskSelectField: boolean,
      updatedAt: string,
    } | null,
    locationActivityTypeID: string,
    owner?: string | null,
    requestedActivityClockEndTime?: string | null,
    requestedActivityClockStartTime?: string | null,
    requestedActivityDuration?: string | null,
    updatedAt: string,
    workingTimeModelDay?:  {
      __typename: "WorkingTimeModelDay",
      createdAt: string,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
      weekday: Weekday,
      workingTimeModelID: string,
    } | null,
    workingTimeModelDayID: string,
    workingTimeModelType: WorkingTimeModelType,
  } | null,
};

export type OnUpdateEmploymentTypeSubscriptionVariables = {
  filter?: ModelSubscriptionEmploymentTypeFilterInput | null,
  owner?: string | null,
};

export type OnUpdateEmploymentTypeSubscription = {
  onUpdateEmploymentType?:  {
    __typename: "EmploymentType",
    createdAt: string,
    employmentTypeIsActive: boolean,
    employmentTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnUpdateGenderTypeSubscriptionVariables = {
  filter?: ModelSubscriptionGenderTypeFilterInput | null,
  owner?: string | null,
};

export type OnUpdateGenderTypeSubscription = {
  onUpdateGenderType?:  {
    __typename: "GenderType",
    createdAt: string,
    genderTypeIsActive: boolean,
    genderTypeLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnUpdateJobTitleTypeSubscriptionVariables = {
  filter?: ModelSubscriptionJobTitleTypeFilterInput | null,
  owner?: string | null,
};

export type OnUpdateJobTitleTypeSubscription = {
  onUpdateJobTitleType?:  {
    __typename: "JobTitleType",
    JobTitleTypeIsActive: boolean,
    JobTitleTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnUpdateLocationSubscriptionVariables = {
  filter?: ModelSubscriptionLocationFilterInput | null,
  owner?: string | null,
};

export type OnUpdateLocationSubscription = {
  onUpdateLocation?:  {
    __typename: "Location",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    automaticWorkingTimeApproval?: boolean | null,
    contactPersonFirstName?: string | null,
    contactPersonLastName?: string | null,
    createdAt: string,
    description?: string | null,
    email?: string | null,
    id: string,
    isHeadquarter?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    legalForm?: string | null,
    legalName?: string | null,
    locationActivityTasks?:  {
      __typename: "ModelLocationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    locationActivityTypes?:  {
      __typename: "ModelLocationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    locationDayCategories?:  {
      __typename: "ModelLocationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    locationIsActive: boolean,
    locationName: string,
    managingDirectorFirstName?: string | null,
    managingDirectorLastName?: string | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    registrationNumber?: string | null,
    showDayCommentField?: boolean | null,
    updatedAt: string,
    users?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    vatID?: string | null,
    website?: string | null,
  } | null,
};

export type OnUpdateLocationActivityTaskSubscriptionVariables = {
  filter?: ModelSubscriptionLocationActivityTaskFilterInput | null,
  owner?: string | null,
};

export type OnUpdateLocationActivityTaskSubscription = {
  onUpdateLocationActivityTask?:  {
    __typename: "LocationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateLocationActivityTypeSubscriptionVariables = {
  filter?: ModelSubscriptionLocationActivityTypeFilterInput | null,
  owner?: string | null,
};

export type OnUpdateLocationActivityTypeSubscription = {
  onUpdateLocationActivityType?:  {
    __typename: "LocationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnUpdateLocationDayCategorySubscriptionVariables = {
  filter?: ModelSubscriptionLocationDayCategoryFilterInput | null,
  owner?: string | null,
};

export type OnUpdateLocationDayCategorySubscription = {
  onUpdateLocationDayCategory?:  {
    __typename: "LocationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    timesheetDayEntries?:  {
      __typename: "ModelTimesheetDayEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnUpdateLocationUserSubscriptionVariables = {
  filter?: ModelSubscriptionLocationUserFilterInput | null,
  owner?: string | null,
};

export type OnUpdateLocationUserSubscription = {
  onUpdateLocationUser?:  {
    __typename: "LocationUser",
    createdAt: string,
    id: string,
    location?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    locationID: string,
    owner?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
  } | null,
};

export type OnUpdateOrganisationSubscriptionVariables = {
  filter?: ModelSubscriptionOrganisationFilterInput | null,
  owner?: string | null,
};

export type OnUpdateOrganisationSubscription = {
  onUpdateOrganisation?:  {
    __typename: "Organisation",
    automaticWorkingTimeApproval: boolean,
    createdAt: string,
    currency: string,
    description?: string | null,
    employmentTypes?:  {
      __typename: "ModelEmploymentTypeConnection",
      nextToken?: string | null,
    } | null,
    genderTypes?:  {
      __typename: "ModelGenderTypeConnection",
      nextToken?: string | null,
    } | null,
    headquarterLocation?:  {
      __typename: "Location",
      automaticWorkingTimeApproval?: boolean | null,
      contactPersonFirstName?: string | null,
      contactPersonLastName?: string | null,
      createdAt: string,
      description?: string | null,
      email?: string | null,
      id: string,
      legalForm?: string | null,
      legalName?: string | null,
      locationIsActive: boolean,
      locationName: string,
      managingDirectorFirstName?: string | null,
      managingDirectorLastName?: string | null,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      registrationNumber?: string | null,
      showDayCommentField?: boolean | null,
      updatedAt: string,
      vatID?: string | null,
      website?: string | null,
    } | null,
    headquarterLocationID?: string | null,
    id: string,
    industry: string,
    jobTitleTypes?:  {
      __typename: "ModelJobTitleTypeConnection",
      nextToken?: string | null,
    } | null,
    language: string,
    locations?:  {
      __typename: "ModelLocationConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTasks?:  {
      __typename: "ModelOrganisationActivityTaskConnection",
      nextToken?: string | null,
    } | null,
    organisationActivityTypes?:  {
      __typename: "ModelOrganisationActivityTypeConnection",
      nextToken?: string | null,
    } | null,
    organisationDayCategories?:  {
      __typename: "ModelOrganisationDayCategoryConnection",
      nextToken?: string | null,
    } | null,
    organisationName: string,
    owner?: string | null,
    showDayCommentField: boolean,
    timeFormat: TimeFormat,
    timezone: string,
    updatedAt: string,
    users?:  {
      __typename: "ModelUserConnection",
      nextToken?: string | null,
    } | null,
    weekConfig: WeekConfig,
    workingTimeModels?:  {
      __typename: "ModelWorkingTimeModelConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnUpdateOrganisationActivityTaskSubscriptionVariables = {
  filter?: ModelSubscriptionOrganisationActivityTaskFilterInput | null,
  owner?: string | null,
};

export type OnUpdateOrganisationActivityTaskSubscription = {
  onUpdateOrganisationActivityTask?:  {
    __typename: "OrganisationActivityTask",
    activityTaskName: string,
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateOrganisationActivityTypeSubscriptionVariables = {
  filter?: ModelSubscriptionOrganisationActivityTypeFilterInput | null,
  owner?: string | null,
};

export type OnUpdateOrganisationActivityTypeSubscription = {
  onUpdateOrganisationActivityType?:  {
    __typename: "OrganisationActivityType",
    activityTypeBillable: boolean,
    activityTypeIsActive: boolean,
    activityTypeLabel: string,
    createdAt: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    showCommentTextarea: boolean,
    showTaskSelectField: boolean,
    updatedAt: string,
  } | null,
};

export type OnUpdateOrganisationDayCategorySubscriptionVariables = {
  filter?: ModelSubscriptionOrganisationDayCategoryFilterInput | null,
  owner?: string | null,
};

export type OnUpdateOrganisationDayCategorySubscription = {
  onUpdateOrganisationDayCategory?:  {
    __typename: "OrganisationDayCategory",
    createdAt: string,
    dayCategoryBillable: boolean,
    dayCategoryIsActive: boolean,
    dayCategoryLabel: string,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateTimesheetDayActivityEntrySubscriptionVariables = {
  filter?: ModelSubscriptionTimesheetDayActivityEntryFilterInput | null,
  owner?: string | null,
};

export type OnUpdateTimesheetDayActivityEntrySubscription = {
  onUpdateTimesheetDayActivityEntry?:  {
    __typename: "TimesheetDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityTask?:  {
      __typename: "LocationActivityTask",
      activityTaskName: string,
      createdAt: string,
      description?: string | null,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationActivityTaskID: string,
    owner?: string | null,
    recordedActivityClockEndTime?: string | null,
    recordedActivityClockStartTime?: string | null,
    recordedDevice?: DeviceType | null,
    sameActivityOrder: number,
    timesheetDayEntry?:  {
      __typename: "TimesheetDayEntry",
      createdAt: string,
      dayDate: string,
      dayEntryStatus: DayEntryStatus,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    timesheetDayEntryID: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateTimesheetDayEntrySubscriptionVariables = {
  filter?: ModelSubscriptionTimesheetDayEntryFilterInput | null,
  owner?: string | null,
};

export type OnUpdateTimesheetDayEntrySubscription = {
  onUpdateTimesheetDayEntry?:  {
    __typename: "TimesheetDayEntry",
    createdAt: string,
    dayDate: string,
    dayEntryStatus: DayEntryStatus,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    timesheetDayActivityEntries?:  {
      __typename: "ModelTimesheetDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    updatedAt: string,
  } | null,
};

export type OnUpdateUserSubscriptionVariables = {
  filter?: ModelSubscriptionUserFilterInput | null,
  owner?: string | null,
};

export type OnUpdateUserSubscription = {
  onUpdateUser?:  {
    __typename: "User",
    address?:  {
      __typename: "Address",
      additionalAddressInfo?: string | null,
      city: string,
      country: string,
      houseNumber: string,
      postalCode: string,
      state?: string | null,
      streetName: string,
    } | null,
    avatar?:  {
      __typename: "S3Resource",
      bucket: string,
      extension: string,
      fromDatabase: boolean,
      isSafeSearch: boolean,
      key: string,
      preview: string,
      processing: boolean,
      region: string,
      s3ResourceID: string,
      safeSearchRequestSuccess: boolean,
      size: number,
      type: string,
      uploadStatus: boolean,
      uploading: boolean,
    } | null,
    birthday?: string | null,
    cognitoID: string,
    cognitoUser?:  {
      __typename: "CognitoUser",
      createDate: string,
      customUsername: string,
      email: string,
      emailVerified: boolean,
      enabled: boolean,
      fax: string,
      firstName: string,
      group: string,
      lastName: string,
      phone: string,
      salutation: string,
      userID: string,
      userSUB: string,
      userStatus: string,
      username: string,
    } | null,
    cognitoUserGroup?:  {
      __typename: "CognitoUserGroup",
      CreationDate: string,
      Description: string,
      GroupName: string,
      LastModifiedDate: string,
      Precedence: number,
      UserPoolId: string,
    } | null,
    createdAt: string,
    emailPrivate?: string | null,
    emailWork: string,
    firstName: string,
    genderType?:  {
      __typename: "GenderType",
      createdAt: string,
      genderTypeIsActive: boolean,
      genderTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    genderTypeID?: string | null,
    id: string,
    isUserActive: boolean,
    lastActive: number,
    lastName: string,
    locations?:  {
      __typename: "ModelLocationUserConnection",
      nextToken?: string | null,
    } | null,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    phoneNumber?: string | null,
    timeFormat?: TimeFormat | null,
    updatedAt: string,
    userSettings?:  {
      __typename: "UserSettings",
      tableSpacing: string,
      tableTheme: string,
    } | null,
    username: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
  } | null,
};

export type OnUpdateWorkingContractSubscriptionVariables = {
  filter?: ModelSubscriptionWorkingContractFilterInput | null,
  owner?: string | null,
};

export type OnUpdateWorkingContractSubscription = {
  onUpdateWorkingContract?:  {
    __typename: "WorkingContract",
    createdAt: string,
    description?: string | null,
    employmentType?:  {
      __typename: "EmploymentType",
      createdAt: string,
      employmentTypeIsActive: boolean,
      employmentTypeLabel: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    employmentTypeID?: string | null,
    hasTrialPeriod: boolean,
    id: string,
    jobTitleType?:  {
      __typename: "JobTitleType",
      JobTitleTypeIsActive: boolean,
      JobTitleTypeLabel: string,
      createdAt: string,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    jobTitleTypeID?: string | null,
    maxWorkingHoursPerWeek?: number | null,
    maxWorkingHoursPerYear?: number | null,
    owner?: string | null,
    salaryAmount?: number | null,
    salaryCurrency?: string | null,
    salaryPaymentFrequency?: SalaryPaymentFrequency | null,
    trialPeriodEndDate?: string | null,
    updatedAt: string,
    user?:  {
      __typename: "User",
      birthday?: string | null,
      cognitoID: string,
      createdAt: string,
      emailPrivate?: string | null,
      emailWork: string,
      firstName: string,
      genderTypeID?: string | null,
      id: string,
      isUserActive: boolean,
      lastActive: number,
      lastName: string,
      organisationID: string,
      owner?: string | null,
      phoneNumber?: string | null,
      timeFormat?: TimeFormat | null,
      updatedAt: string,
      username: string,
    } | null,
    userID: string,
    workingContractEndDate?: string | null,
    workingContractName: string,
    workingContractStartDate?: string | null,
    workingContractStatus: WorkingContractStatus,
    workingHoursPerPeriod?: number | null,
    workingHoursPeriodType?: WorkingHoursPeriodType | null,
    workingTimeMode?: WorkingTimeMode | null,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelID?: string | null,
  } | null,
};

export type OnUpdateWorkingTimeModelSubscriptionVariables = {
  filter?: ModelSubscriptionWorkingTimeModelFilterInput | null,
  owner?: string | null,
};

export type OnUpdateWorkingTimeModelSubscription = {
  onUpdateWorkingTimeModel?:  {
    __typename: "WorkingTimeModel",
    createdAt: string,
    description?: string | null,
    id: string,
    organisation?:  {
      __typename: "Organisation",
      automaticWorkingTimeApproval: boolean,
      createdAt: string,
      currency: string,
      description?: string | null,
      headquarterLocationID?: string | null,
      id: string,
      industry: string,
      language: string,
      organisationName: string,
      owner?: string | null,
      showDayCommentField: boolean,
      timeFormat: TimeFormat,
      timezone: string,
      updatedAt: string,
      weekConfig: WeekConfig,
    } | null,
    organisationID: string,
    owner?: string | null,
    updatedAt: string,
    workingContracts?:  {
      __typename: "ModelWorkingContractConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelDays?:  {
      __typename: "ModelWorkingTimeModelDayConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelIsActive: boolean,
    workingTimeModelName: string,
  } | null,
};

export type OnUpdateWorkingTimeModelDaySubscriptionVariables = {
  filter?: ModelSubscriptionWorkingTimeModelDayFilterInput | null,
  owner?: string | null,
};

export type OnUpdateWorkingTimeModelDaySubscription = {
  onUpdateWorkingTimeModelDay?:  {
    __typename: "WorkingTimeModelDay",
    createdAt: string,
    id: string,
    locationDayCategory?:  {
      __typename: "LocationDayCategory",
      createdAt: string,
      dayCategoryBillable: boolean,
      dayCategoryIsActive: boolean,
      dayCategoryLabel: string,
      id: string,
      locationID: string,
      owner?: string | null,
      updatedAt: string,
    } | null,
    locationDayCategoryID: string,
    owner?: string | null,
    updatedAt: string,
    weekday: Weekday,
    workingTimeModel?:  {
      __typename: "WorkingTimeModel",
      createdAt: string,
      description?: string | null,
      id: string,
      organisationID: string,
      owner?: string | null,
      updatedAt: string,
      workingTimeModelIsActive: boolean,
      workingTimeModelName: string,
    } | null,
    workingTimeModelDayActivityEntries?:  {
      __typename: "ModelWorkingTimeModelDayActivityEntryConnection",
      nextToken?: string | null,
    } | null,
    workingTimeModelID: string,
  } | null,
};

export type OnUpdateWorkingTimeModelDayActivityEntrySubscriptionVariables = {
  filter?: ModelSubscriptionWorkingTimeModelDayActivityEntryFilterInput | null,
  owner?: string | null,
};

export type OnUpdateWorkingTimeModelDayActivityEntrySubscription = {
  onUpdateWorkingTimeModelDayActivityEntry?:  {
    __typename: "WorkingTimeModelDayActivityEntry",
    createdAt: string,
    id: string,
    locationActivityType?:  {
      __typename: "LocationActivityType",
      activityTypeBillable: boolean,
      activityTypeIsActive: boolean,
      activityTypeLabel: string,
      createdAt: string,
      id: string,
      locationID: string,
      owner?: string | null,
      showCommentTextarea: boolean,
      showTaskSelectField: boolean,
      updatedAt: string,
    } | null,
    locationActivityTypeID: string,
    owner?: string | null,
    requestedActivityClockEndTime?: string | null,
    requestedActivityClockStartTime?: string | null,
    requestedActivityDuration?: string | null,
    updatedAt: string,
    workingTimeModelDay?:  {
      __typename: "WorkingTimeModelDay",
      createdAt: string,
      id: string,
      locationDayCategoryID: string,
      owner?: string | null,
      updatedAt: string,
      weekday: Weekday,
      workingTimeModelID: string,
    } | null,
    workingTimeModelDayID: string,
    workingTimeModelType: WorkingTimeModelType,
  } | null,
};
