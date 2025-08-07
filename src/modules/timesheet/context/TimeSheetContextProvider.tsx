'use client';

import { ReactNode, useEffect, useMemo, useState, useRef } from 'react';

import {
  SortingState,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import dayjs from 'dayjs';
import { nanoid } from 'nanoid';

import { ListViewType } from '@/components/TimeSheet/types';
import { useAppData } from '@/hooks';
import {
  DayEntryColumns,
  ActivityEntryColumns,
} from '@/modules/timesheet/columns';
// import { ExpandedState } from '@/modules/timesheet/types.d';
import { SelectOption, Task, ActivityEntryType, TimeSheetType } from '@/types';
import formatToCalendarMonthButtonText from '@/utils/times/timeFormatting/formatToCalendarMonthButtonText';
import formatToCalendarWeekButtonText from '@/utils/times/timeFormatting/formatToCalendarWeekButtonText';

import { assignSameActivityOrder } from '../utils/assignSameActivityOrder';

import TimeSheetContext from './TimeSheetContext';
import { AddTimesheetActivityEntryProps } from './WorkingTimeModelContext';

import type { ExpandedState } from '@tanstack/react-table';

export type UpdateDayEntryDataParams = {
  dayEntryId: string;
  newData: TimeSheetType | ActivityEntryType;
};

export type UpdateActivityEntryDataParams = {
  dayEntryId: string;
  activityEntryId: string;
  newData: ActivityEntryType;
};

export type TimeSheetProviderProps = {
  children: ReactNode;
  userId?: string;
};

export type DeleteActivityEntryProps = {
  dayEntryId: string;
  activityEntryId: string;
};

// export type AddActivityEntryProps = { dayEntryId: string; activityId: string };

const TimeSheetProvider = ({ children, userId }: TimeSheetProviderProps) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [sorting, setSorting] = useState<SortingState>([
    { id: 'dayTableDayEntry', desc: true },
  ]);
  const [listView, setListView] = useState<ListViewType>('today');
  const [selectedMonth, setSelectedMonth] = useState<SelectOption>({
    value: dayjs().format('YYYY-MM'),
    label: formatToCalendarMonthButtonText(),
  });
  const [selectedWeek, setSelectedWeek] = useState<SelectOption>({
    value: dayjs().startOf('isoWeek').format('YYYY-MM-DD'),
    label: formatToCalendarWeekButtonText(),
  });
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const isInitialLoad = useRef(true);

  const { timeSheetData: data, setTimeSheetData } = useAppData();

  // const [collapsedToday, setCollapsedToday] = useState(false);

  // Filter data by userId if provided
  const userSpecificData = useMemo(() => {
    if (!userId) return data;
    return data.filter((row) => row.id === userId);
  }, [data, userId]);

  useEffect(() => {
    // Only expand today's row on initial load
    if (!isInitialLoad.current) return;

    const today = dayjs().startOf('day');
    const todayRowId = userSpecificData.find((row) =>
      dayjs(row.dayDate).isSame(today, 'day'),
    )?.id;

    if (todayRowId) {
      setExpanded((prevExpanded) => ({
        ...(typeof prevExpanded === 'object' ? prevExpanded : {}),
        [todayRowId]: true,
      }));
    }

    isInitialLoad.current = false;
  }, [userSpecificData]);

  // Filter data based on the selected view
  const filteredData: TimeSheetType[] = useMemo(() => {
    return userSpecificData.filter((row) => {
      return listView === 'today'
        ? dayjs(row.dayDate).isToday()
        : listView === 'week'
          ? dayjs(row.dayDate).isSame(
              dayjs(selectedWeek.value, 'YYYY-MM-DD'),
              'isoWeek',
            )
          : listView === 'month'
            ? dayjs(row.dayDate).isSame(
                dayjs(selectedMonth.value, 'YYYY-MM'),
                'month',
              )
            : false;
    });
  }, [userSpecificData, listView, selectedWeek.value, selectedMonth.value]);

  // Update loading state based on data
  useEffect(() => {
    if (data) setIsLoading(false);
    else setIsLoading(true);
  }, [data]);

  // Update dayEntry data
  const updateDayEntryData = ({
    dayEntryId,
    newData,
  }: UpdateDayEntryDataParams) => {
    // Update main row in the table data
    setTimeSheetData((prevData) => {
      return prevData.map((row) =>
        row.id === dayEntryId
          ? {
              ...row,
              ...newData,
            }
          : row,
      );
    });
  };

  // Update subrow data and then merge it into the main dat
  const updateActivityEntryData = ({
    dayEntryId,
    activityEntryId,
    newData,
  }: UpdateActivityEntryDataParams) => {
    // Update the main data to trigger table re-render
    setTimeSheetData((prevData: TimeSheetType[]) => {
      return prevData.map((row) =>
        row.id === dayEntryId
          ? {
              ...row,
              activityEntry: row.activityEntry?.map((activityEntry) =>
                activityEntry.id === activityEntryId
                  ? { ...activityEntry, ...newData }
                  : activityEntry,
              ),
            }
          : row,
      );
    });
  };

  // Delete subrows and update the main data
  const deleteActivityEntry = ({
    dayEntryId,
    activityEntryId,
  }: DeleteActivityEntryProps) => {
    setTimeSheetData((prevData: TimeSheetType[]) => {
      const updatedData = prevData.map((dayEntry) => {
        if (dayEntry.id === dayEntryId) {
          const updatedActivityEntry = dayEntry.activityEntry?.filter(
            (activityEntry) => activityEntry.id !== activityEntryId,
          );

          return {
            ...dayEntry,
            activityEntry: updatedActivityEntry,
          };
        }
        return dayEntry;
      });

      return assignSameActivityOrder(updatedData);
    });
  };

  // Add a new subrow to the main data
  const addTimesheetActivityEntry = ({
    dayEntryId,
    activityId,
  }: AddTimesheetActivityEntryProps) => {
    setTimeSheetData((prevData) => {
      const updatedData = prevData.map((dayEntry) => {
        if (dayEntry.id !== dayEntryId) return dayEntry;

        // Collect existing tasks from other activityEntry with the same activityId
        const existingTasks = dayEntry.activityEntry
          ?.filter(
            (activityEntry: ActivityEntryType) =>
              activityEntry.activityId === activityId &&
              activityEntry.activityTask,
          )
          .flatMap(
            (activityEntry: ActivityEntryType) =>
              activityEntry.activityTask || [],
          );

        const uniqueTasks = [
          ...new Set(existingTasks?.map((task: Task) => task.label)),
        ].map((label) => ({
          id: nanoid(),
          label: label as string,
          selected: false,
        }));

        // Create a new activityEntry
        const newActivityEntry: ActivityEntryType = {
          id: nanoid(),
          activityId,
          recordedActivityClockStartTime: null,
          recordedActivityClockEndTime: null,
          activityTask: uniqueTasks.length > 0 ? uniqueTasks : undefined,
          activityComment: undefined,
          sameActivityOrder: null, // to be assigned later
        };

        return {
          ...dayEntry,
          activityEntry: [...(dayEntry.activityEntry || []), newActivityEntry],
        };
      });

      return assignSameActivityOrder(updatedData);
    });

    // Expand the row where the new activity is being added
    setExpanded((prevExpanded) => ({
      ...(typeof prevExpanded === 'object' ? prevExpanded : {}),
      [dayEntryId]: true,
    }));
  };

  // const onExpandedChange = (
  //   updaterOrValue: ExpandedState | ((prev: ExpandedState) => ExpandedState),
  // ) => {
  //   const newExpanded =
  //     typeof updaterOrValue === 'function'
  //       ? updaterOrValue(expanded)
  //       : updaterOrValue;

  //   const today = dayjs().startOf('day');
  //   const todayRowId = userSpecificData.find((row) =>
  //     dayjs(row.dayDate).isSame(today, 'day'),
  //   )?.id;

  //   if (todayRowId) {
  //     // If "Today" was previously collapsed, prevent it from expanding again
  //     if (collapsedToday && newExpanded[todayRowId]) {
  //       delete newExpanded[todayRowId]; // Remove "Today" from expanded state
  //     }

  //     // If "Today" is being collapsed, update state
  //     if (!newExpanded[todayRowId]) {
  //       setCollapsedToday(true);
  //     }
  //   }

  //   setExpanded(newExpanded);
  // };

  const table = useReactTable({
    data: filteredData,
    columns: DayEntryColumns /* memoizedDayEntryColumns */,
    state: {
      sorting,
      expanded,
    },
    getRowId: (row) => String(row.id) || nanoid(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    onExpandedChange: (updater) => {
      const newExpanded =
        typeof updater === 'function' ? updater(expanded) : updater;
      setExpanded(newExpanded as ExpandedState);
    },
    getSubRows: (row) => row.activityEntry as TimeSheetType[] | undefined,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <TimeSheetContext.Provider
      value={{
        ActivityEntryColumns:
          ActivityEntryColumns /* memoizedActivityEntryColumns */,
        table,
        isLoading,
        setIsLoading,
        listView,
        setListView,
        selectedMonth,
        setSelectedMonth,
        selectedWeek,
        setSelectedWeek,
        deleteActivityEntry,
        addTimesheetActivityEntry,
        updateActivityEntryData,
        updateDayEntryData,
        getSortedRowModel,
        userId,
      }}
    >
      {children}
    </TimeSheetContext.Provider>
  );
};

export default TimeSheetProvider;
