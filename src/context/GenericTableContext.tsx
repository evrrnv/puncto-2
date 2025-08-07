'use client';

import { createContext } from 'react';

import { Table } from '@tanstack/react-table';

import {
  Branch,
  UserType,
  DayTypeOptionsType,
  ActivityTypesType,
  TaskType,
  GenderType,
  WorkingContractConditionsDataType,
  JobTitleDataType,
  ContractTypeDataType,
  WorkingTimeModelType,
} from '../modules/timesheet/types';

import { HandleRowClickArgs } from './GenericTableProvider';

export interface GenericTableContextType {
  organizationLocationsTable: Table<Branch>;
  toggleBranchStatus?: (branchId: string) => void;
  deleteRowById?: (rowId: string) => void;

  userTable: Table<UserType>;
  toggleUserStatus?: (userId: string) => void;
  deleteUserById?: (rowId: string) => void;

  dayTypeTable: Table<DayTypeOptionsType>;
  toggleDayTypeStatus?: (dayTypeId: string) => void;
  deleteDayTypeById?: (rowId: string) => void;

  activityTypesTable: Table<ActivityTypesType>;
  toggleActivityTypeStatus?: (dayTypeId: string) => void;
  deleteActivityTypeById?: (rowId: string) => void;

  jobTitlesTable: Table<JobTitleDataType>;
  toggleJobTitleStatus?: (jobTitleId: string) => void;
  deleteJobTitleById?: (rowId: string) => void;

  taskTable: Table<TaskType>;
  toggleTaskTableStatus?: (dayTypeId: string) => void;
  deleteTaskTableById?: (rowId: string) => void;

  genderTable: Table<GenderType>;
  toggleGenderStatus?: (dayTypeId: string) => void;
  deleteGenderById?: (rowId: string) => void;

  contractTable: Table<WorkingContractConditionsDataType>;
  toggleContractStatus?: (dayTypeId: string) => void;
  deleteContractById?: (rowId: string) => void;

  contractTypesTable: Table<ContractTypeDataType>;
  toggleContractTypeStatus?: (dayTypeId: string) => void;
  deleteContractTypeById?: (rowId: string) => void;

  workingTimeModelTable: Table<WorkingTimeModelType>;
  toggleWorkingTimeModelStatus?: (workingTimeModelId: string) => void;
  deleteWorkingTimeModelById?: (rowId: string) => void;
  duplicateWorkingTimeModelById?: (rowId: string) => void;

  employeeWorkingTimeModelTable: Table<UserType>;

  handleRowClick: <T extends { id: string }>(
    args: HandleRowClickArgs<T>,
  ) => void;
}

const GenericTableContext = createContext<GenericTableContextType | undefined>(
  undefined,
);

export default GenericTableContext;
