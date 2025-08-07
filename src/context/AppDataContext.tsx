'use client';

import { createContext, SetStateAction } from 'react';

import { TimeSheetType } from '@/types';

import {
  UserType,
  GlobalSettingsType,
  OrganisationType,
  DayTypeOptionsTypeGroup,
  ActivityTypesTypeGroup,
  WorkingContractConditionsDataType,
  Branch,
  TaskType,
  GenderType,
  JobTitleDataType,
  ContractTypeDataType,
  WorkingTimeModelType,
} from '../modules/timesheet/types';

export type SelectedTableEntryKey =
  | 'contractId'
  | 'employeeId'
  | 'taskId'
  | 'genderId'
  | 'jobTitleId'
  | 'contractTypeId'
  | 'dayTypeId'
  | 'activityTypeId'
  | 'locationId';

export type SelectedTableEntry = {
  key: SelectedTableEntryKey;
  id: string;
};

export type SelectedTableEntryDataMap = {
  contractId: WorkingContractConditionsDataType;
  employeeId: UserType;
  taskId: TaskType;
  genderId: GenderType;
  jobTitleId: JobTitleDataType;
  contractTypeId: ContractTypeDataType;
  dayTypeId: DayTypeOptionsTypeGroup;
  activityTypeId: ActivityTypesTypeGroup;
  locationId: Branch;
};

export type SelectedTableEntryData =
  SelectedTableEntryDataMap[SelectedTableEntryKey];

// Define the Data Context Type
type AppDataContextType = {
  timeSheetData: TimeSheetType[];
  setTimeSheetData: (value: SetStateAction<TimeSheetType[]>) => void;

  userData: UserType[];
  setUserData: (value: SetStateAction<UserType[]>) => void;
  updateUserData: (value: Partial<UserType>) => void;
  deleteUserById: (userId: string) => void;

  isAdmin: boolean;

  organisationData: OrganisationType;
  setOrganisationData: (value: SetStateAction<OrganisationType>) => void;
  updateOrganisationData: (value: Partial<OrganisationType>) => void;

  organisationBranchData: Branch[];
  setOrganisationBranchData: (value: SetStateAction<Branch[]>) => void;
  updateOrganisationBranchData: (value: Partial<Branch>) => void;

  globalSettings: GlobalSettingsType;
  setGlobalSettings: (value: SetStateAction<GlobalSettingsType>) => void;

  dayTypeOptions: DayTypeOptionsTypeGroup[];
  setDayTypeOptions: (value: SetStateAction<DayTypeOptionsTypeGroup[]>) => void;

  activityTypes: ActivityTypesTypeGroup[];
  setActivityTypes: (value: SetStateAction<ActivityTypesTypeGroup[]>) => void;

  effectiveWorkingContractConditionsData: WorkingContractConditionsDataType[];
  setEffectiveWorkingContractConditionsData: (
    value: SetStateAction<WorkingContractConditionsDataType[]>,
  ) => void;

  selectedTableEntry: Record<string, string> | null;
  setSelectedTableEntry: (
    value: SetStateAction<Record<string, string> | null>,
  ) => void;

  selectedTableEntryData: SelectedTableEntryData | null;
  setSelectedTableEntryData: (
    value: SetStateAction<SelectedTableEntryData | null>,
  ) => void;

  selectedUserId: string | null;
  setSelectedUserId: (value: SetStateAction<string | null>) => void;

  breadcrumbParamData: Record<string, string> | undefined;
  setBreadcrumbParamData: (
    value: SetStateAction<Record<string, string> | undefined>,
  ) => void;

  updateWorkingContractConditionsData: (params: {
    updated: Partial<WorkingContractConditionsDataType>;
    id: string;
  }) => void;
  deleteWorkingContractConditionsById: (contractId: string) => void;

  effectiveWorkingTimeModelData: WorkingTimeModelType | undefined;

  taskData: TaskType[];
  setTaskData: (value: SetStateAction<TaskType[]>) => void;

  genderData: GenderType[];
  setGenderData: (value: SetStateAction<GenderType[]>) => void;

  jobTitlesData: JobTitleDataType[];
  setJobTitlesData: (value: SetStateAction<JobTitleDataType[]>) => void;

  contractTypesData: ContractTypeDataType[];
  setContractTypesData: (value: SetStateAction<ContractTypeDataType[]>) => void;

  workingTimeModelData: WorkingTimeModelType[];
  setWorkingTimeModelData: (
    value: SetStateAction<WorkingTimeModelType[]>,
  ) => void;
  updateWorkingTimeModelData: (updated: Partial<WorkingTimeModelType>) => void;
  deleteWorkingTimeModelById: (workingTimeModelId: string) => void;
};

// Create the Data Context
const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

export default AppDataContext;
