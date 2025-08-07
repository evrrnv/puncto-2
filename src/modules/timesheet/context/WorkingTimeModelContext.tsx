'use client';

import { createContext, Dispatch, SetStateAction } from 'react';

import { Table, ColumnDef, ExpandedState } from '@tanstack/react-table';

import { ActivityEntryType } from '@/types';

import {
  WorkingTimeModelDayType,
  WorkingTimeModelType,
  WorkingTimeModelDayActivityEntry,
  Weekday,
} from '../types';

export interface WorkingTimeModelDurationProps {
  billableType?: 'billable' | 'nonBillable' | 'total' | undefined | null;
  activityTypeId?: string | null | undefined;
  weekday: Weekday | null | undefined;
  workingTimeModel: WorkingTimeModelType | undefined;
  activityEntryId?: string | null;
}

export interface AddTimesheetActivityEntryProps {
  dayEntryId: number | string;
  activityId: string;
}

export interface RemoveActivityEntryProps {
  day: number;
  activityId: string;
}

export interface DeleteWorkingTimeModelActivityEntryProps {
  dayEntryId: string;
  activityEntryId: string;
  workingTimeModelId: string;
}

export interface UpdateWorkingTimeModelActivityEntryProps {
  dayEntryId: string;
  activityEntryId: string;
  newData: ActivityEntryType;
}

export interface AddWorkingTimeModelActivityEntryProps {
  dayEntryId: string;
  activityId: string;
}

export type WorkingTimeModelActivityEntryNewDataProps = {
  day: number;
  activityId: string;
  elapsedTime: number;
  requestedTime: number;
  occurrences: number;
  remainingTime: number;
};

interface WorkingTimeModelProps {
  initialWorkingTimeModelArray: WorkingTimeModelType[];
  setInitialWorkingTimeModelArray: (
    value: SetStateAction<WorkingTimeModelType[]>,
  ) => void;

  effectiveWorkingTimeModel: WorkingTimeModelType | undefined;

  setEffectiveWorkingTimeModel: (
    params: SetStateAction<WorkingTimeModelType | undefined>,
  ) => void;
  customWorkingTimeModelDuration: number;
  setCustomWorkingTimeModelDuration: (value: SetStateAction<number>) => void;
  workingTimeModelBillableDuration: number;
  workingTimeModelNonBillableDuration: number;
  workingTimeModelTotalDuration: number;
  workingTimeModelDefinitionTable: Table<WorkingTimeModelDayType>;
  deleteWorkingTimeModelDefinitionActivityEntry: (
    params: DeleteWorkingTimeModelActivityEntryProps,
  ) => void;

  addWorkingTimeModelDefinitionActivityEntry: (
    params: AddWorkingTimeModelActivityEntryProps,
  ) => void;

  updateWorkingTimeModelDefinitionDayEntryData: (params: {
    dayEntryId: string;
    newData: WorkingTimeModelDayType;
    setWorkingTimeModel: Dispatch<SetStateAction<WorkingTimeModelType | null>>;
  }) => void;
  updateWorkingTimeModelDefinitionActivityEntryData: (
    params: UpdateWorkingTimeModelActivityEntryProps,
  ) => void;
  toggleRowExpanded: (rowId: string) => void;
  deleteWorkingTimeModelDefinitionActivityEntriesForDay: (params: {
    dayEntryId: string;
    setWorkingTimeModel: Dispatch<SetStateAction<WorkingTimeModelType | null>>;
  }) => void;
  copyWorkingTimeModelDefinitionActivityEntriesToAllDays: (params: {
    dayEntryId: string;
    setWorkingTimeModel: Dispatch<SetStateAction<WorkingTimeModelType | null>>;
  }) => void;
  formValues: Record<string, unknown> | null;
  setFormValues: (values: Record<string, unknown>) => void;
  ActivityEntryColumns: ColumnDef<WorkingTimeModelDayActivityEntry, unknown>[];
  isLoading: boolean;
  expandAllRows: () => void;
  setExpanded: (value: SetStateAction<ExpandedState>) => void;
  expanded: ExpandedState;
  workingTimeModelDefinition: WorkingTimeModelType | undefined;
  setWorkingTimeModelDefinition: (
    value: SetStateAction<WorkingTimeModelType | undefined>,
  ) => void;
  readOnlyWorkingTimeModelDefinition: boolean;
  setReadOnlyWorkingTimeModelDefinition: (
    value: SetStateAction<boolean>,
  ) => void;
}

const WorkingTimeModelContext = createContext<
  WorkingTimeModelProps | undefined
>(undefined);

export default WorkingTimeModelContext;
