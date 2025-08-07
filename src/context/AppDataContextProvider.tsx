'use client';

import { ReactNode, useEffect, useMemo, useState } from 'react';

import dayjs from 'dayjs';
import { nanoid } from 'nanoid';
import { useParams } from 'next/navigation';

import {
  WorkingTimeModel,
  GlobalSettings as InitialGlobalSettings,
  OrganisationData as InitialOrganisationData,
  TimeSheetData as InitialTimeSheetData,
  UserData as InitialUserData,
  DayTypeOptions as InitialDayTypeOptions,
  ActivityTypes as InitialActivityTypes,
  WorkingContractConditionsData as InitialWorkingContractConditionsData,
  TasksData as InitialTasksData,
  GenderData as InitialGenderData,
  JobTitleData as InitialJobTitleData,
  ContractTypeData as InitialContractTypeData,
  WorkingTimeModel as InitialWorkingTimeModelData,
} from '@/modules/timesheet/TimeSheetData';
import { assignSameActivityOrder } from '@/modules/timesheet/utils';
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

import AppDataContext, { SelectedTableEntryData } from './AppDataContext';

// Data Provider to manage global state
const AppDataProvider = ({ children }: { children: ReactNode }) => {
  const slug = useParams();

  const [timeSheetData, setTimeSheetData] =
    useState<TimeSheetType[]>(InitialTimeSheetData);

  const [userData, setUserData] = useState<UserType[]>(InitialUserData);

  const [taskData, setTaskData] = useState<TaskType[]>(InitialTasksData);

  const [genderData, setGenderData] = useState<GenderType[]>(InitialGenderData);

  const [jobTitlesData, setJobTitlesData] =
    useState<JobTitleDataType[]>(InitialJobTitleData);

  const [contractTypesData, setContractTypesData] = useState<
    ContractTypeDataType[]
  >(InitialContractTypeData);

  const [organisationData, setOrganisationData] = useState<OrganisationType>(
    InitialOrganisationData,
  );
  const [organisationBranchData, setOrganisationBranchData] = useState<
    Branch[]
  >(InitialOrganisationData?.locations);

  const [globalSettings, setGlobalSettings] = useState<GlobalSettingsType>(
    InitialGlobalSettings,
  );

  const [dayTypeOptions, setDayTypeOptions] = useState<
    DayTypeOptionsTypeGroup[]
  >(InitialDayTypeOptions);

  const [workingTimeModelData, setWorkingTimeModelData] = useState<
    WorkingTimeModelType[]
  >(InitialWorkingTimeModelData);

  const [activityTypes, setActivityTypes] =
    useState<ActivityTypesTypeGroup[]>(InitialActivityTypes);

  // Assigned working contract condition ids for the user - for current dev enviroment the first user from the array of users
  const effectiveWorkingContractIds =
    userData[0]?.assignedWorkingContractConditionsId ?? [];

  // Find the matching contracts from the contract data
  const effectiveMatchingContracts =
    InitialWorkingContractConditionsData.filter((contract) =>
      effectiveWorkingContractIds.includes(contract.id),
    );

  const [
    effectiveWorkingContractConditionsData,
    setEffectiveWorkingContractConditionsData,
  ] = useState<WorkingContractConditionsDataType[]>(effectiveMatchingContracts);

  const [selectedTableEntry, setSelectedTableEntry] = useState<Record<
    string,
    string
  > | null>(null);

  const [selectedTableEntryData, setSelectedTableEntryData] =
    useState<SelectedTableEntryData | null>(null);

  const [selectedUserId, setSelectedUserId] = useState<string | null>(
    userData[0]?.id,
  );

  const [breadcrumbParamData, setBreadcrumbParamData] = useState<
    Record<string, string> | undefined
  >(undefined);

  const isAdmin = userData[0]?.isAdmin || false;

  useEffect(() => {
    const extractedUserData = userData.find((u) => u.id === selectedUserId);

    const fullName = `${extractedUserData?.firstName} ${extractedUserData?.lastName}`;

    setBreadcrumbParamData({
      paramId: extractedUserData?.id || '',
      paramValue: fullName || '',
    });
  }, [userData, selectedUserId]);

  useEffect(() => {
    const today = dayjs().startOf('day');
    const filtered = timeSheetData.filter((item) =>
      dayjs(item.dayDate).isSame(today, 'day'),
    );

    console.log('Filtered timeSheetData for today:', filtered);
  }, [timeSheetData]);

  const effectiveContract = effectiveMatchingContracts.find(
    (contract) => contract.isActive,
  );

  const effectiveWorkingTimeModelId = effectiveContract?.workingTimeModelId;

  const effectiveWorkingTimeModelData = useMemo(() => {
    return WorkingTimeModel.find(
      (wtm) => wtm.id === effectiveWorkingTimeModelId,
    );
  }, [effectiveWorkingTimeModelId]);

  // Currently not used start

  // Contract selected by the user in the contract overview table
  // const selectedContract = effectiveWorkingContractConditionsData.find(
  //   (contract) => contract.id === slug?.contractId,
  // );

  // const selectedWorkingTimeModelId =
  //   (selectedTableEntryData as WorkingContractConditionsDataType)
  //     ?.workingTimeModelId ?? selectedContract?.workingTimeModelId;

  // const selectedWorkingTimeModelData = useMemo(() => {
  //   return WorkingTimeModel.find(
  //     (wtm) => wtm.id === selectedWorkingTimeModelId,
  //   );
  // }, [selectedWorkingTimeModelId]);

  // Currently not used end

  useEffect(() => {
    const updatedTimeSheetData = timeSheetData.map((entry) => {
      // const entryDayOfWeek = dayjs(entry.dayDate).isoWeekday();
      const entryDayOfWeek = dayjs(entry.dayDate).format('dddd').toLowerCase();

      const requiredActivities =
        effectiveWorkingTimeModelData?.workingTimeModelDays?.find(
          (day) => day.weekday === entryDayOfWeek,
        )?.workingTimeModelDayActivityEntries || [];

      const existingActivityEntries = entry.activityEntry || [];

      const existingActivityIds = new Set(
        existingActivityEntries.map((ae) => ae.activityId),
      );

      const missingActivities = requiredActivities.filter(
        (ra) => !existingActivityIds.has(ra.activityTypeId),
      );

      const newActivityEntries = missingActivities.map((ma) => ({
        id: nanoid(),
        activityId: ma.activityTypeId,
        requestedActivityDuration: ma.requestedActivityDuration,
        recordedActivityClockStartTime: null,
        recordedActivityClockEndTime: null,
        activityTask: undefined,
        activityComment: undefined,
        sameActivityOrder: null,
      }));

      const allActivityEntries = [
        ...existingActivityEntries,
        ...newActivityEntries,
      ];

      const activityEntriesWithOrder = assignSameActivityOrder([
        {
          ...entry,
          activityEntry: allActivityEntries,
        },
      ]);

      return {
        ...entry,
        activityEntry: activityEntriesWithOrder[0].activityEntry,
      };
    });

    setTimeSheetData(updatedTimeSheetData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveWorkingTimeModelData?.workingTimeModelDays]);

  const updateUserData = (updated: Partial<UserType>) => {
    setUserData((prev) => {
      return prev.map((user, index) => {
        if (index === 0) {
          return {
            ...user,
            ...updated,
          };
        }
        return user;
      });
    });
  };

  const updateWorkingContractConditionsData = ({
    updated,
    id,
  }: {
    updated: Partial<WorkingContractConditionsDataType>;
    id: string;
  }) => {
    setEffectiveWorkingContractConditionsData((prev) => {
      return prev.map((contract) => {
        if (contract.id === id) {
          return {
            ...contract,
            ...updated,
          };
        }
        return contract;
      });
    });
  };

  const deleteWorkingContractConditionsById = (contractId: string) => {
    setEffectiveWorkingContractConditionsData((prev) =>
      prev.filter((contract) => contract.id !== contractId),
    );
  };

  const deleteUserById = (userId: string) => {
    setUserData((prev) => prev.filter((user) => user.id !== userId));
  };

  const updateOrganisationData = (updated: Partial<OrganisationType>) => {
    setOrganisationData((prev) => ({
      ...prev,
      ...updated,
    }));
  };

  const updateWorkingTimeModelData = (
    updated: Partial<WorkingTimeModelType>,
  ) => {
    setWorkingTimeModelData((prev) =>
      prev.map((model) =>
        model.id === updated.id ? { ...model, ...updated } : model,
      ),
    );
  };

  const deleteWorkingTimeModelById = (modelId: string) => {
    setWorkingTimeModelData((prev) =>
      prev.filter((model) => model.id !== modelId),
    );
  };

  const updateOrganisationBranchData = (updated: Partial<Branch>) => {
    setOrganisationBranchData((prev) =>
      prev.map((branch) =>
        branch.id === updated.id ? { ...branch, ...updated } : branch,
      ),
    );
  };

  useEffect(() => {
    if (selectedTableEntry) {
      const { key, id } = selectedTableEntry;

      switch (key) {
        case 'contractId': {
          const contract = effectiveWorkingContractConditionsData.find(
            (c) => c.id === id,
          );
          setSelectedTableEntryData(contract ?? null);
          break;
        }
        case 'employeeId': {
          const employee = InitialUserData.find((e) => e.id === id);
          setSelectedTableEntryData(employee ?? null);
          break;
        }
        case 'taskId': {
          const task = InitialTasksData.find((t) => t.id === id);
          setSelectedTableEntryData(task ?? null);
          break;
        }
        case 'genderId': {
          const gender = InitialGenderData.find((g) => g.id === id);
          setSelectedTableEntryData(gender ?? null);
          break;
        }
        case 'jobTitleId': {
          const jobTitle = InitialJobTitleData.find((j) => j.id === id);
          setSelectedTableEntryData(jobTitle ?? null);
          break;
        }
        case 'contractTypeId': {
          const contractType = InitialContractTypeData.find((c) => c.id === id);
          setSelectedTableEntryData(contractType ?? null);
          break;
        }
        case 'dayTypeId': {
          const dayType = InitialDayTypeOptions.find((d) => d.id === id);
          setSelectedTableEntryData(dayType ?? null);
          break;
        }
        case 'activityTypeId': {
          const activityType = InitialActivityTypes.find((a) => a.id === id);
          setSelectedTableEntryData(activityType ?? null);
          break;
        }
        default:
          setSelectedTableEntryData(null);
      }
    } else if (slug?.contractId) {
      const contract = effectiveWorkingContractConditionsData.find(
        (contract) => contract.id === slug?.contractId,
      );
      setSelectedTableEntryData(contract ?? null);
    } else if (slug?.employeeId) {
      const employee = InitialUserData.find(
        (user) => user.id === slug?.employeeId,
      );
      setSelectedTableEntryData(employee ?? null);
    }
    /* else if (slug?.taskId) {
      const task = InitialTasksData.find((task) => task.id === slug?.taskId);
      setSelectedTableEntryData(task ?? null);
    } */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    selectedTableEntry,
    slug?.contractId,
    effectiveWorkingContractConditionsData,
  ]);

  return (
    <AppDataContext.Provider
      value={{
        timeSheetData,
        setTimeSheetData,
        userData,
        setUserData,
        isAdmin,
        organisationData,
        setOrganisationData,
        globalSettings,
        setGlobalSettings,
        dayTypeOptions,
        setDayTypeOptions,
        activityTypes,
        setActivityTypes,
        effectiveWorkingContractConditionsData,
        setEffectiveWorkingContractConditionsData,
        updateUserData,
        updateWorkingContractConditionsData,
        deleteWorkingContractConditionsById,
        deleteUserById,
        updateOrganisationData,
        organisationBranchData,
        setOrganisationBranchData,
        updateOrganisationBranchData,
        taskData,
        setTaskData,
        genderData,
        setGenderData,
        breadcrumbParamData,
        setBreadcrumbParamData,
        selectedUserId,
        setSelectedUserId,
        jobTitlesData,
        setJobTitlesData,
        contractTypesData,
        setContractTypesData,
        selectedTableEntry,
        setSelectedTableEntry,
        selectedTableEntryData,
        setSelectedTableEntryData,
        effectiveWorkingTimeModelData,
        workingTimeModelData,
        setWorkingTimeModelData,
        updateWorkingTimeModelData,
        deleteWorkingTimeModelById,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export default AppDataProvider;
