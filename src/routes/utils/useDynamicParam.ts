import { ParamValue } from 'next/dist/server/request/params';

import { useAppData } from '@/hooks';

export const useDynamicParam = (slug: Record<string, ParamValue>) => {
  const {
    organisationData,
    userData,
    effectiveWorkingContractConditionsData,
    genderData,
    jobTitlesData,
    contractTypesData,
    dayTypeOptions,
    activityTypes,
    taskData,
    workingTimeModelData,
  } = useAppData();

  const results: Array<{ key: string; value: string; name?: string }> = [];

  for (const [key, rawValue] of Object.entries(slug)) {
    if (typeof rawValue !== 'string') continue;

    const value = rawValue;

    // Job Titles
    if (key === 'jobTitleId') {
      const jobTitleLabel = jobTitlesData.find((b) => b.id === value)?.label;
      results.push({ key, value, name: jobTitleLabel });
    }

    // Contract Data
    else if (key === 'contractId') {
      const contractName = effectiveWorkingContractConditionsData.find(
        (b) => b.id === value,
      )?.name;
      results.push({ key, value, name: contractName });
    }

    // Day Types
    else if (key === 'dayTypeId') {
      const selectedDayTypeId = organisationData.dayTypeOptionsId;

      const dayTypeLabel = dayTypeOptions
        ?.find((b) => b.id === selectedDayTypeId)
        ?.dayTypeOptions?.find((b) => b.id === value)?.label;

      results.push({ key, value, name: dayTypeLabel });
    }

    // Activity Types
    else if (key === 'activityTypeId') {
      const selectedActivityTypeId = organisationData.activityTypesId;

      const activityTypeLabel = activityTypes
        .find((b) => b.id === selectedActivityTypeId)
        ?.activityTypes?.find((b) => b.id === value)?.label;
      results.push({ key, value, name: activityTypeLabel });
    }

    // Tasks
    else if (key === 'taskId') {
      const taskLabel = taskData.find((b) => b.id === value)?.assignment;
      results.push({ key, value, name: taskLabel });
    }

    // Custom Fields
    // else if (key === 'customFieldId') {
    //   const activityTypeLabel = organisationData?.activityTypes.find(
    //     (b) => b.id === value,
    //   )?.label;
    //   results.push({ key, value, name: activityTypeLabel });
    // }

    // Gender Types
    else if (key === 'genderId') {
      const genderLabel = genderData.find((b) => b.id === value)?.label;

      results.push({ key, value, name: genderLabel });
    }

    // Contract Types
    else if (key === 'contractTypeId') {
      const contractTypeLabel = contractTypesData.find(
        (b) => b.id === value,
      )?.label;
      results.push({ key, value, name: contractTypeLabel });
    }

    // Employees
    else if (key === 'employeeId') {
      const employee = userData?.find((b) => b.id === value);
      results.push({
        key,
        value,
        name: `${employee?.firstName || ''} ${employee?.lastName || ''}`.trim(),
      });
    }

    // Locations
    else if (key === 'locationId') {
      const locationName = organisationData?.locations.find(
        (b) => b.id === value,
      )?.name;
      results.push({ key, value, name: locationName });
    }

    // Working Time Models
    else if (key === 'workingTimeModelId') {
      const workingTimeModel = workingTimeModelData?.find(
        (b) => b.id === value,
      )?.workingTimeModelName;
      results.push({ key, value, name: workingTimeModel });
    }
  }

  return results;
};
