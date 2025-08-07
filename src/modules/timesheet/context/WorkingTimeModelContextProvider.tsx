'use client';

import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';

import {
  ExpandedState,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import duration from 'dayjs/plugin/duration';
import { nanoid } from 'nanoid';

import { useAppData } from '@/hooks';
import { WorkingTimeModel as InitialWorkingTimeModelArray } from '@/modules/timesheet/TimeSheetData';
import { getActivityEntryColumns } from '@/modules/workingTimeModel/columns/ActivityEntryColumns';
import {
  /* DayEntryColumns, */ getDayEntryColumns,
} from '@/modules/workingTimeModel/columns/DayEntryColumns';

import {
  WorkingTimeModelDayActivityEntry,
  WorkingTimeModelDayType,
  WorkingTimeModelType,
} from '../types';
import { calculateWorkingTimeModelDuration } from '../utils/calculateWorkingTimeModelDuration';

import WorkingTimeModelContext, {
  AddWorkingTimeModelActivityEntryProps,
  DeleteWorkingTimeModelActivityEntryProps,
  UpdateWorkingTimeModelActivityEntryProps,
} from './WorkingTimeModelContext';

dayjs.extend(duration);

dayjs.extend(customParseFormat);

export type WorkingTimeModelProviderProps = { children: ReactNode };

const WorkingTimeModelProvider = ({
  children,
}: WorkingTimeModelProviderProps) => {
  const hasInitialized = useRef(false);

  const [
    workingTimeModelBillableDuration,
    setWorkingTimeModelBillableDuration,
  ] = useState<number>(0);

  const [
    workingTimeModelNonBillableDuration,
    setWorkingTimeModelNonBillableDuration,
  ] = useState<number>(0);

  const [workingTimeModelTotalDuration, setWorkingTimeModelTotalDuration] =
    useState<number>(0);

  const [customWorkingTimeModelDuration, setCustomWorkingTimeModelDuration] =
    useState<number>(0);

  const [expanded, setExpanded] = useState<ExpandedState>({});

  const { effectiveWorkingTimeModelData } = useAppData();

  const [formValues, setFormValues] = useState<Record<string, unknown> | null>(
    null,
  );

  const [isLoading, setIsLoading] = useState(true);

  const [effectiveWorkingTimeModel, setEffectiveWorkingTimeModel] = useState<
    WorkingTimeModelType | undefined
  >(effectiveWorkingTimeModelData);

  const [initialWorkingTimeModelArray, setInitialWorkingTimeModelArray] =
    useState<WorkingTimeModelType[]>(InitialWorkingTimeModelArray);

  const [workingTimeModelDefinition, setWorkingTimeModelDefinition] = useState<
    WorkingTimeModelType | undefined
  >(InitialWorkingTimeModelArray[0]);

  const [
    readOnlyWorkingTimeModelDefinition,
    setReadOnlyWorkingTimeModelDefinition,
  ] = useState(false);

  useEffect(() => {
    if (!effectiveWorkingTimeModelData) return;

    setEffectiveWorkingTimeModel(effectiveWorkingTimeModelData);
  }, [effectiveWorkingTimeModelData]);

  useEffect(() => {
    if (!workingTimeModelDefinition) return;

    const needsUpdate = workingTimeModelDefinition.workingTimeModelDays.some(
      // (day) => !(day.dayDate instanceof Date),
      (day) => !day.weekday,
    );

    if (needsUpdate) {
      setWorkingTimeModelDefinition(workingTimeModelDefinition);
    }
  }, [workingTimeModelDefinition]);

  // Loading skeleton in working time model table
  useEffect(() => {
    if (workingTimeModelDefinition) {
      setIsLoading(false);
    } else {
      setIsLoading(true);
    }
  }, [workingTimeModelDefinition]);

  // Handle row expansion in working time model table
  useEffect(() => {
    const firstRowId =
      workingTimeModelDefinition?.workingTimeModelDays?.[0]?.weekday;

    if (firstRowId && !hasInitialized.current) {
      setExpanded((prev) => ({
        ...(typeof prev === 'object' ? prev : {}),
        [firstRowId]: true,
      }));
      hasInitialized.current = true;
    }
  }, [workingTimeModelDefinition]);

  // Handle toggle for row expansion in working time model table
  const toggleRowExpanded = (rowId: string) => {
    setExpanded((prev) => {
      const flat = prev as Record<string, boolean>;
      return {
        ...flat,
        [rowId]: !flat[rowId],
      };
    });
  };

  // useEffect to update state when workingTimeModel changes
  useEffect(() => {
    const workingTimeModelBillableDuration = calculateWorkingTimeModelDuration({
      billableType: 'billable',
      activityTypeId: null,
      weekday: null,
      workingTimeModel: effectiveWorkingTimeModel,
    });

    const workingTimeModelNonBillableDuration =
      calculateWorkingTimeModelDuration({
        billableType: 'nonBillable',
        activityTypeId: null,
        weekday: null,
        workingTimeModel: effectiveWorkingTimeModel,
      });

    const workingTimeModelTotalDuration = calculateWorkingTimeModelDuration({
      billableType: 'total',
      activityTypeId: null,
      weekday: null,
      workingTimeModel: effectiveWorkingTimeModel,
    });

    const customWorkingTimeModelDuration = calculateWorkingTimeModelDuration({
      billableType: null,
      activityTypeId: null,
      weekday: null,
      workingTimeModel: effectiveWorkingTimeModel,
    });
    setCustomWorkingTimeModelDuration(customWorkingTimeModelDuration);

    setWorkingTimeModelBillableDuration(workingTimeModelBillableDuration);

    setWorkingTimeModelNonBillableDuration(workingTimeModelNonBillableDuration);

    setWorkingTimeModelTotalDuration(workingTimeModelTotalDuration);
  }, [effectiveWorkingTimeModel]);

  // Delete subrows and update the main data
  const deleteWorkingTimeModelDefinitionActivityEntry = ({
    dayEntryId,
    activityEntryId,
  }: DeleteWorkingTimeModelActivityEntryProps) => {
    setWorkingTimeModelDefinition((prevData) => {
      if (!prevData) return prevData;

      const updatedData = {
        ...prevData,
        workingTimeModelDays: prevData.workingTimeModelDays.map((dayEntry) => {
          if (dayEntry.weekday === dayEntryId) {
            const updatedActivityEntries =
              dayEntry.workingTimeModelDayActivityEntries?.filter(
                (activityEntry) => activityEntry.id !== activityEntryId,
              );

            return {
              ...dayEntry,
              workingTimeModelDayActivityEntries: updatedActivityEntries,
            };
          }
          return dayEntry;
        }),
      };

      return updatedData;
    });
  };

  // Add a new subrow to the main data
  const addWorkingTimeModelDefinitionActivityEntry = ({
    dayEntryId,
    activityId,
  }: AddWorkingTimeModelActivityEntryProps) => {
    setWorkingTimeModelDefinition((prevData) => {
      // Check that prevData and prevData.days exist
      if (!prevData || !prevData.workingTimeModelDays) return prevData;

      const updatedData = {
        ...prevData, // Keep the original id and recurrence
        workingTimeModelDays: prevData.workingTimeModelDays.map((dayEntry) => {
          if (dayEntry.weekday !== dayEntryId) return dayEntry;

          // Create a new activity entry
          const newActivityEntry: WorkingTimeModelDayActivityEntry = {
            id: nanoid(),
            workingTimeModelType: 'fixed',
            activityTypeId: activityId,
            requestedActivityDuration: '00:00:00.000',
            requestedActivityClockStartTime: dayjs().format('00:00:00.000'),
            requestedActivityClockEndTime: dayjs().format('00:00:00.000'),
          };

// Removed the console.log statement as it is not suitable for production code.

          // Update the day's activities
          return {
            ...dayEntry,
            workingTimeModelDayActivityEntries: [
              ...(dayEntry.workingTimeModelDayActivityEntries || []),
              newActivityEntry,
            ],
          };
        }),
      };
      return updatedData;
    });
  };

  // Update subrow data and then merge it into the main data
  const updateWorkingTimeModelDefinitionActivityEntryData = ({
    dayEntryId,
    activityEntryId,
    newData,
  }: UpdateWorkingTimeModelActivityEntryProps) => {
    setWorkingTimeModelDefinition((prevData) => {
      if (!prevData) return prevData;

      return {
        ...prevData,
        workingTimeModelDays: prevData.workingTimeModelDays.map((day) =>
          day.weekday === dayEntryId
            ? {
                ...day,
                workingTimeModelDayActivityEntries:
                  day.workingTimeModelDayActivityEntries?.map(
                    (activityEntry) =>
                      activityEntry.id === activityEntryId
                        ? { ...activityEntry, ...newData }
                        : activityEntry,
                  ),
              }
            : day,
        ),
      };
    });
  };

  // Update day entry data (for day type)
  const updateWorkingTimeModelDefinitionDayEntryData = ({
    dayEntryId,
    newData,
  }: {
    dayEntryId: string;
    newData: WorkingTimeModelDayType;
  }) => {
    setWorkingTimeModelDefinition((prevData) => {
      if (!prevData) return prevData;

      return {
        ...prevData,
        workingTimeModelDays: prevData.workingTimeModelDays.map((day) =>
          day.weekday === dayEntryId ? { ...day, ...newData } : day,
        ),
      };
    });
  };

  // Delete all activity entries for a specific day (clear function)
  const deleteWorkingTimeModelDefinitionActivityEntriesForDay = ({
    dayEntryId,
  }: {
    dayEntryId: string;
  }) => {
    setWorkingTimeModelDefinition((prevData) => {
      if (!prevData) return prevData;

      return {
        ...prevData,
        workingTimeModelDays: prevData.workingTimeModelDays.map((day) =>
          day.weekday === dayEntryId
            ? {
                ...day,
                workingTimeModelDayActivityEntries: [],
              }
            : day,
        ),
      };
    });
  };

  // Copy activity entries from the first day to all other days
  const copyWorkingTimeModelDefinitionActivityEntriesToAllDays = () => {
    setWorkingTimeModelDefinition((prevData) => {
      if (!prevData) return prevData;

      const firstDayActivities =
        prevData.workingTimeModelDays[0]?.workingTimeModelDayActivityEntries ||
        [];

      return {
        ...prevData,
        workingTimeModelDays: prevData.workingTimeModelDays.map((day) =>
          day.weekday === 'monday'
            ? day
            : {
                ...day,
                workingTimeModelDayActivityEntries: [...firstDayActivities],
              },
        ),
      };
    });
  };

  const RedefinedActivityEntryColumns = getActivityEntryColumns(
    !readOnlyWorkingTimeModelDefinition,
  );

  const RedefinedDayEntryColumns = getDayEntryColumns(
    !readOnlyWorkingTimeModelDefinition,
  );

  const workingTimeModelDefinitionTable = useReactTable<
    WorkingTimeModelDayType & {
      activities?: WorkingTimeModelDayActivityEntry[];
    }
  >({
    data: workingTimeModelDefinition?.workingTimeModelDays ?? [],
    columns: RedefinedDayEntryColumns,
    getRowId: (row) => row.weekday,
    state: { expanded },
    onExpandedChange: setExpanded,
    getSubRows: (row) =>
      row.workingTimeModelDayActivityEntries as unknown as WorkingTimeModelDayType[],
    getCoreRowModel: getCoreRowModel(),
  });

  // Expand all rows working time model table
  const expandAllRows = useCallback(() => {
    const newExpanded: Record<string, boolean> = {};
    workingTimeModelDefinitionTable.getRowModel().rows.forEach((row) => {
      newExpanded[row.id] = true;
    });
    setExpanded(newExpanded);
  }, [workingTimeModelDefinitionTable]);

  // Run it when the data changes:
  useEffect(() => {
    if (!workingTimeModelDefinition || hasInitialized.current) return;

    expandAllRows();
    hasInitialized.current = true;
  }, [workingTimeModelDefinition, expandAllRows]);

  return (
    <WorkingTimeModelContext.Provider
      value={{
        initialWorkingTimeModelArray,
        setInitialWorkingTimeModelArray,
        setEffectiveWorkingTimeModel,
        customWorkingTimeModelDuration,
        setCustomWorkingTimeModelDuration,
        workingTimeModelBillableDuration,
        workingTimeModelNonBillableDuration,
        workingTimeModelTotalDuration,
        workingTimeModelDefinitionTable,
        ActivityEntryColumns: RedefinedActivityEntryColumns,
        addWorkingTimeModelDefinitionActivityEntry,
        deleteWorkingTimeModelDefinitionActivityEntry,
        updateWorkingTimeModelDefinitionDayEntryData,
        updateWorkingTimeModelDefinitionActivityEntryData,
        expanded,
        setExpanded,
        toggleRowExpanded,
        expandAllRows,
        deleteWorkingTimeModelDefinitionActivityEntriesForDay,
        copyWorkingTimeModelDefinitionActivityEntriesToAllDays,
        isLoading,
        formValues,
        setFormValues,
        effectiveWorkingTimeModel,
        workingTimeModelDefinition,
        setWorkingTimeModelDefinition,
        readOnlyWorkingTimeModelDefinition,
        setReadOnlyWorkingTimeModelDefinition,
      }}
    >
      {children}
    </WorkingTimeModelContext.Provider>
  );
};

export default WorkingTimeModelProvider;
