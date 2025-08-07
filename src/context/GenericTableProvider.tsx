'use client';

import { ReactNode, useCallback, useMemo } from 'react';

import { Row } from '@tanstack/react-table';
import { nanoid } from 'nanoid';
import { ParamValue } from 'next/dist/server/request/params';
import { useParams, useRouter } from 'next/navigation';

import { getContractTypesColumns } from '@/modules/settings/components/columns/ContractTypesColumns';
import { getJobTitlesColumns } from '@/modules/settings/components/columns/JobTitlesColumns';
import { getWorkingTimeModelColumns } from '@/modules/settings/components/columns/WorkingTimeModelColumns';
import { getWorkingTimeModelEmployeeOverviewColumns } from '@/modules/settings/components/columns/WorkingTimeModelEmployeeOverviewColumns';
import { createMergedSlug } from '@/modules/settings/utils/createMergedSlug';
import { WorkingContractConditionsData } from '@/modules/timesheet/TimeSheetData';
import { getFirstChildRouteByPath } from '@/routes/utils/getFirstChildRouteByPath';
import { replacePathParams } from '@/routes/utils/replacePathParams';
import { getFilteredUsersByWorkingTimeModel } from '@/utils/employees/getFilteredUsersByWorkingTimeModel';

import { useAppData } from '../hooks';
import { useGenericTable } from '../hooks/useGenericTable';
import { getActivityTypesColumns } from '../modules/settings/components/columns/ActivityTypesColumns';
import { getContractOverviewColumns } from '../modules/settings/components/columns/ContractOverviewColumns';
import { getDayTypeColumns } from '../modules/settings/components/columns/DayTypeColumns';
import { getEmployeeOverviewColumns } from '../modules/settings/components/columns/EmployeeOverviewColumns';
import { getGenderColumns } from '../modules/settings/components/columns/GenderColumns';
import { getLocationsColumns } from '../modules/settings/components/columns/LocationsColumns';
import { getTaskColumns } from '../modules/settings/components/columns/TaskColumns';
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

import GenericTableContext from './GenericTableContext';

export type HandleRowClickArgs<T extends { id: string } = { id: string }> = {
  row: Row<T>;
  pathname: string;
  slug: Record<string, ParamValue>;
  key?: string;
};

export type WorkingTimePageProviderProps = { children: ReactNode };

export type GenericTableColumnDefinitionParams = {
  onDelete: (rowId: string) => void;
  onToggleStatus?: (rowId: string) => void;
  onDuplication?: (rowId: string) => void;
};

const GenericTableProvider = ({ children }: WorkingTimePageProviderProps) => {
  const slug = useParams();

  const {
    setOrganisationData,
    setUserData,
    setDayTypeOptions,
    setActivityTypes,
    setTaskData,
    setGenderData,
    setEffectiveWorkingContractConditionsData,
    organisationData,
    userData,
    taskData,
    genderData,
    dayTypeOptions,
    effectiveWorkingContractConditionsData,
    activityTypes,
    jobTitlesData,
    setJobTitlesData,
    contractTypesData,
    setContractTypesData,
    setSelectedTableEntry,
    workingTimeModelData,
    setWorkingTimeModelData,
    deleteWorkingTimeModelById,
  } = useAppData();

  const router = useRouter();

  // Organization (Branch) handlers
  const handleToggleStatus = useCallback(
    (id: string): void => {
      setOrganisationData((prevData) => ({
        ...prevData,
        locations: prevData.locations.map((item) =>
          item.id === id ? { ...item, isActive: !item.isActive } : item,
        ),
      }));
    },
    [setOrganisationData],
  );

  const handleDeleteBranch = useCallback(
    (id: string): void => {
      setOrganisationData((prevData) => ({
        ...prevData,
        locations: prevData.locations.filter((branch) => branch.id !== id),
      }));
    },
    [setOrganisationData],
  );

  const handleDuplicationBranch = useCallback(
    (id: string) => {
      setOrganisationData((prevData) => {
        const branchToDuplicate = prevData.locations.find(
          (branch) => branch.id === id,
        );
        if (!branchToDuplicate) return prevData;

        const duplicatedBranch = {
          ...branchToDuplicate,
          id: nanoid(),
          name: `${branchToDuplicate.name} (copy)`,
        };

        return {
          ...prevData,
          locations: [...prevData.locations, duplicatedBranch],
        };
      });
    },
    [setOrganisationData],
  );

  // User handlers
  const handleToggleUserStatus = useCallback(
    (id: string): void => {
      setUserData((prevData) =>
        prevData.map((item) =>
          item.id === id ? { ...item, isActive: !item.isActive } : item,
        ),
      );
    },
    [setUserData],
  );

  const handleDeleteUser = useCallback(
    (id: string) => {
      setUserData((prevData) => prevData.filter((item) => item.id !== id));
    },
    [setUserData],
  );

  const handleDuplicationUser = useCallback(
    (id: string) => {
      setUserData((prevData) => {
        const userToDuplicate = prevData.find((user) => user.id === id);
        if (!userToDuplicate) return prevData;

        const duplicatedUser = {
          ...userToDuplicate,
          id: nanoid(),
          firstName: `${userToDuplicate.firstName} (copy)`,
        };

        return [...prevData, duplicatedUser];
      });
    },
    [setUserData],
  );

  // DayType handlers
  const handleDeleteDayType = (id: string) => {
    setDayTypeOptions((prevData) =>
      prevData.map((option) => ({
        ...option,
        dayTypeOptions: option.dayTypeOptions.filter((item) => item.id !== id),
      })),
    );
  };

  const handleToggleDayTypeStatus = (id: string) => {
    setDayTypeOptions((prevData) =>
      prevData.map((group) => ({
        ...group,
        dayTypeOptions: group.dayTypeOptions.map((item) =>
          item.id === id ? { ...item, isActive: !item.isActive } : item,
        ),
      })),
    );
  };

  // ActivityType handlers
  const handleDeleteActivityType = (id: string) => {
    setActivityTypes((prevData) =>
      prevData.map((type) => ({
        ...type,
        activityTypes: type.activityTypes.filter((item) => item.id !== id),
      })),
    );
  };

  const handleToggleActivityStatus = useCallback(
    (id: string): void => {
      setActivityTypes((prevData) =>
        prevData.map((type) => ({
          ...type,
          activityTypes: type.activityTypes.map((item) =>
            item.id === id ? { ...item, isActive: !item.isActive } : item,
          ),
        })),
      );
    },
    [setActivityTypes],
  );

  const handleDuplicationActivityType = useCallback(
    (id: string) => {
      setActivityTypes((prevData) =>
        prevData.map((group) => {
          const activityToDuplicate = group.activityTypes.find(
            (activity) => activity.id === id,
          );

          if (!activityToDuplicate) return group;

          return {
            ...group,
            activityTypes: [
              ...group.activityTypes,
              {
                ...activityToDuplicate,
                id: nanoid(),
                label: `${activityToDuplicate.label} (copy)`,
              },
            ],
          };
        }),
      );
    },
    [setActivityTypes],
  );

  // Task handlers
  const handleToggleTaskStatus = useCallback(
    (id: string): void => {
      setTaskData((prevData) =>
        prevData.map((item) =>
          item.id === id ? { ...item, isActive: !item.isActive } : item,
        ),
      );
    },
    [setTaskData],
  );

  const handleDeleteTask = useCallback(
    (id: string): void => {
      setTaskData((prevData) => prevData.filter((item) => item.id !== id));
    },
    [setTaskData],
  );

  // Gender handlers
  const handleToggleGenderStatus = useCallback(
    (id: string): void => {
      setGenderData((prevData) =>
        prevData.map((item) =>
          item.id === id ? { ...item, isActive: !item.isActive } : item,
        ),
      );
    },
    [setGenderData],
  );

  const handleDeleteGender = useCallback(
    (id: string): void => {
      setGenderData((prevData) => prevData.filter((item) => item.id !== id));
    },
    [setGenderData],
  );

  // Job Titles handlers
  const handleDeleteJobTitle = useCallback(
    (id: string): void => {
      setJobTitlesData((prevData) => prevData.filter((item) => item.id !== id));
    },
    [setJobTitlesData],
  );

  const handleToggleJobTitleStatus = useCallback(
    (id: string): void => {
      setJobTitlesData((prevData) =>
        prevData.map((item) =>
          item.id === id ? { ...item, isActive: !item.isActive } : item,
        ),
      );
    },
    [setJobTitlesData],
  );

  // Contract Types handlers
  const handleDeleteContractType = useCallback(
    (id: string): void => {
      setContractTypesData((prevData) =>
        prevData.filter((item) => item.id !== id),
      );
    },
    [setContractTypesData],
  );
  const handleToggleContractTypeStatus = useCallback(
    (id: string): void => {
      setContractTypesData((prevData) =>
        prevData.map((item) =>
          item.id === id ? { ...item, isActive: !item.isActive } : item,
        ),
      );
    },
    [setContractTypesData],
  );

  // Contract handlers
  const handleDeleteContract = useCallback(
    (id: string): void => {
      setEffectiveWorkingContractConditionsData((prevData) =>
        prevData.filter((item) => item.id !== id),
      );
    },
    [setEffectiveWorkingContractConditionsData],
  );

  const handleToggleContractStatus = useCallback(
    (id: string): void => {
      setEffectiveWorkingContractConditionsData((prevData) =>
        prevData.map((item) =>
          item.id === id ? { ...item, isActive: !item.isActive } : item,
        ),
      );
    },
    [setEffectiveWorkingContractConditionsData],
  );

  const handleDuplicationContract = useCallback(
    (id: string) => {
      setEffectiveWorkingContractConditionsData((prevData) => {
        const contractToDuplicate = prevData.find(
          (contract) => contract.id === id,
        );
        if (!contractToDuplicate) return prevData;

        const duplicatedContract = {
          ...contractToDuplicate,
          id: nanoid(),
          name: `${contractToDuplicate.name} (copy)`,
        };

        return [...prevData, duplicatedContract];
      });
    },
    [setEffectiveWorkingContractConditionsData],
  );

  // Working Time Model handlers
  const handleToggleContractStatusForWorkingTimeModel = useCallback(
    (id: string): void => {
      setWorkingTimeModelData((prevData) =>
        prevData.map((item) =>
          item.id === id
            ? { ...item, isActive: !item.workingTimeModelIsActive }
            : item,
        ),
      );
    },
    [setWorkingTimeModelData],
  );

  const handleDuplicationWorkingTimeModel = useCallback(
    (id: string) => {
      setWorkingTimeModelData((prevData) => {
        const modelToDuplicate = prevData.find((model) => model.id === id);
        if (!modelToDuplicate) return prevData;

        const duplicatedModel = {
          ...modelToDuplicate,
          id: nanoid(),
          name: `${modelToDuplicate.workingTimeModelName} (copy)`,
        };

        return [...prevData, duplicatedModel];
      });
    },
    [setWorkingTimeModelData],
  );

  // Table definitions
  const { table: organizationLocationsTable } = useGenericTable<Branch>({
    initialData: organisationData?.locations ?? [],
    getColumns: useCallback(
      () =>
        getLocationsColumns({
          onToggleStatus: handleToggleStatus,
          onDelete: handleDeleteBranch,
          onDuplication: handleDuplicationBranch,
        }),
      [handleToggleStatus, handleDeleteBranch, handleDuplicationBranch],
    ),
  });

  // Get the selected location ID from the slug
  const selectedLocationId = slug.locationId as string | undefined;

  // Filter user data based on the selected location ID
  const filteredUsers = useMemo(() => {
    return selectedLocationId
      ? userData.filter((user) => user.locationId.includes(selectedLocationId))
      : userData;
  }, [userData, selectedLocationId]);

  // User table used in the employee overview and in the location settings
  const { table: userTable } = useGenericTable<UserType>({
    initialData: filteredUsers,
    getColumns: useCallback(
      () =>
        getEmployeeOverviewColumns({
          onToggleStatus: handleToggleUserStatus,
          onDelete: handleDeleteUser,
          onDuplication: handleDuplicationUser,
        }),
      [handleToggleUserStatus, handleDeleteUser, handleDuplicationUser],
    ),
  });

  // Get the selected working time model ID from the slug
  const workingTimeModelId = slug.workingTimeModelId as string | undefined;

  // Filter user data based on the working time model ID
  const filteredUserForEmployeeWorkingTimeModelTable = useMemo(() => {
    return getFilteredUsersByWorkingTimeModel(
      userData,
      WorkingContractConditionsData,
      workingTimeModelId,
    );
  }, [userData, workingTimeModelId]);

  // User table used in the employee overview and in the location settings
  const { table: employeeWorkingTimeModelTable } = useGenericTable<UserType>({
    initialData: filteredUserForEmployeeWorkingTimeModelTable,
    getColumns: useCallback(
      () =>
        getWorkingTimeModelEmployeeOverviewColumns({
          onToggleStatus: handleToggleUserStatus,
          onDelete: handleDeleteUser,
          onDuplication: handleDuplicationUser,
        }),
      [handleToggleUserStatus, handleDeleteUser, handleDuplicationUser],
    ),
  });

  const { table: dayTypeTable } = useGenericTable<DayTypeOptionsType>({
    initialData: dayTypeOptions[0]?.dayTypeOptions || [],
    getColumns: () =>
      getDayTypeColumns({
        onDelete: handleDeleteDayType,
        onToggleStatus: handleToggleDayTypeStatus,
      }),
  });

  const { table: activityTypesTable } = useGenericTable<ActivityTypesType>({
    initialData: activityTypes[0]?.activityTypes || [],
    getColumns: () =>
      getActivityTypesColumns({
        onToggleStatus: handleToggleActivityStatus,
        onDelete: handleDeleteActivityType,
        onDuplication: handleDuplicationActivityType,
      }),
  });

  const { table: taskTable } = useGenericTable<TaskType>({
    initialData: taskData,
    getColumns: useCallback(
      () =>
        getTaskColumns({
          onToggleStatus: handleToggleTaskStatus,
          onDelete: handleDeleteTask,
        }),
      [handleToggleTaskStatus, handleDeleteTask],
    ),
  });

  const { table: genderTable } = useGenericTable<GenderType>({
    initialData: genderData,
    getColumns: useCallback(
      () =>
        getGenderColumns({
          onToggleStatus: handleToggleGenderStatus,
          onDelete: handleDeleteGender,
        }),
      [handleToggleGenderStatus, handleDeleteGender],
    ),
  });

  const { table: jobTitlesTable } = useGenericTable<JobTitleDataType>({
    initialData: jobTitlesData,
    getColumns: useCallback(
      () =>
        getJobTitlesColumns({
          onToggleStatus: handleToggleJobTitleStatus,
          onDelete: handleDeleteJobTitle,
        }),
      [handleDeleteJobTitle, handleToggleJobTitleStatus],
    ),
  });

  const { table: contractTypesTable } = useGenericTable<ContractTypeDataType>({
    initialData: contractTypesData,
    getColumns: useCallback(
      () =>
        getContractTypesColumns({
          onToggleStatus: handleToggleContractTypeStatus,
          onDelete: handleDeleteContractType,
        }),
      [handleToggleContractTypeStatus, handleDeleteContractType],
    ),
  });

  const { table: contractTable } =
    useGenericTable<WorkingContractConditionsDataType>({
      initialData: effectiveWorkingContractConditionsData,
      getColumns: useCallback(
        () =>
          getContractOverviewColumns({
            onToggleStatus: handleToggleContractStatus,
            onDelete: handleDeleteContract,
            onDuplication: handleDuplicationContract,
          }),
        [
          handleToggleContractStatus,
          handleDeleteContract,
          handleDuplicationContract,
        ],
      ),
    });

  const { table: workingTimeModelTable } =
    useGenericTable<WorkingTimeModelType>({
      initialData: workingTimeModelData,
      getColumns: useCallback(
        () =>
          getWorkingTimeModelColumns({
            onToggleStatus: handleToggleContractStatusForWorkingTimeModel,
            onDelete: deleteWorkingTimeModelById,
            onDuplication: handleDuplicationWorkingTimeModel,
          }),
        [
          handleToggleContractStatusForWorkingTimeModel,
          deleteWorkingTimeModelById,
          handleDuplicationWorkingTimeModel,
        ],
      ),
    });

  const handleRowClick = <T extends { id: string }>({
    row,
    pathname,
    slug,
    key,
  }: HandleRowClickArgs<T>): void => {
    const rowId = row.original.id;

    // Get the first child route path based on the current pathname
    const nextChildRoute = getFirstChildRouteByPath({
      pathname,
    }).path;

    const mergedSlug = createMergedSlug({
      existingSlug: slug,
      slugToConstructKey: key ?? '',
      slugToConstructValue: rowId,
    });

    // Replace path parameters in the next child route with the mapped parameters
    const pathWithReplacedParams = replacePathParams({
      path: nextChildRoute,
      slug: mergedSlug,
    });

    setSelectedTableEntry({ key: key ?? '', id: rowId });

    router.push(pathWithReplacedParams);
  };

  return (
    <GenericTableContext.Provider
      value={{
        organizationLocationsTable,
        userTable,
        dayTypeTable,
        activityTypesTable,
        taskTable,
        genderTable,
        contractTable,
        jobTitlesTable,
        contractTypesTable,
        workingTimeModelTable,
        employeeWorkingTimeModelTable,
        handleRowClick,
      }}
    >
      {children}
    </GenericTableContext.Provider>
  );
};

export default GenericTableProvider;
