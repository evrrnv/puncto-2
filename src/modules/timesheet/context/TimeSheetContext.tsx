'use client';

import { createContext, SetStateAction } from 'react';

import { ColumnDef, Table } from '@tanstack/react-table';

import { ListViewType } from '@/components/TimeSheet/types';
import { SelectOption, ActivityEntryType, TimeSheetType } from '@/types';

import {
  DeleteActivityEntryProps,
  UpdateDayEntryDataParams,
  UpdateActivityEntryDataParams,
} from './TimeSheetContextProvider';
import { AddTimesheetActivityEntryProps } from './WorkingTimeModelContext';

interface ITimeSheetContextProps {
  table: Table<TimeSheetType>;
  setIsLoading: (value: SetStateAction<boolean>) => void;
  listView: ListViewType;
  setListView: (value: SetStateAction<ListViewType>) => void;
  selectedMonth: SelectOption;
  setSelectedMonth: (value: SetStateAction<SelectOption>) => void;
  selectedWeek: SelectOption;
  setSelectedWeek: (value: SetStateAction<SelectOption>) => void;
  deleteActivityEntry: (params: DeleteActivityEntryProps) => void;
  addTimesheetActivityEntry: (params: AddTimesheetActivityEntryProps) => void;
  updateActivityEntryData: (params: UpdateActivityEntryDataParams) => void;
  updateDayEntryData: (params: UpdateDayEntryDataParams) => void;
  getSortedRowModel: () => void;
  ActivityEntryColumns: ColumnDef<ActivityEntryType>[];
  isLoading: boolean;
  userId?: string;
}

const TimeSheetContext = createContext<ITimeSheetContextProps | undefined>(
  undefined,
);

export default TimeSheetContext;
