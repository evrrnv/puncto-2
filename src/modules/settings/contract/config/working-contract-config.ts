import { WorkingContractConditionsDataType } from '../../../timesheet/types';

export const getWorkingContractGeneralConfig = (
  contract?: WorkingContractConditionsDataType,
) => ({
  defaultValues: {
    name: contract?.name || '',
    description: contract?.description || '',
  },
});

export const getWorkingContractConditionsConfig = (
  contract?: WorkingContractConditionsDataType,
) => ({
  defaultValues: {
    contractTypeId: contract?.contractTypeId || '',
    currency: contract?.currency || '',
    paymentFrequency: contract?.paymentFrequency || '',
    salary: contract?.salary ?? 0,
    startDate: contract?.startDate || null,
    endDate: contract?.endDate || null,
    isTrialPeriod: contract?.isTrialPeriod || false,
    trialPeriodEndDate: contract?.trialPeriodEndDate || null,
    jobTitleId: contract?.jobTitleId || '',
    isStartDate: contract?.isStartDate || false,
  },
});

export const getWorkingContractWorkingTimeModelConfig = (
  contract?: WorkingContractConditionsDataType,
) => ({
  defaultValues: {
    workingTimeMode: contract?.workingTimeMode || 'simple',
    workingHoursPerPeriod: contract?.workingHoursPerPeriod ?? 40,
    workingHoursPeriodType: contract?.workingHoursPeriodType || 'week',
    maxHoursPerWeek: contract?.maxHoursPerWeek ?? 0,
    maxHoursPerYear: contract?.maxHoursPerYear ?? 0,
    workingTimeModelId: contract?.workingTimeModelId || '',
  },
});

export const getWorkingContractStatusDeletionConfig = (
  contract?: WorkingContractConditionsDataType,
) => ({
  defaultValues: {
    isActive: contract?.isActive ?? true,
  },
});
