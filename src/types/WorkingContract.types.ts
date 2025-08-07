import { SelectionSet } from 'aws-amplify/api';

import utils from '@/utils';
import { Schema } from 'queryClient';

import { TypeKeysEnum } from './General.types';

export const WorkingContractSelectionSet = [
  'id',
  'workingContractName',
  'description',
  'workingContractStatus',
  'workingContractStartDate',
  'workingContractEndDate',
  'salaryAmount',
  'salaryCurrency',
  'salaryPaymentFrequency',
  'hasTrialPeriod',
  'trialPeriodEndDate',
  'workingTimeMode',
  'workingHoursPerPeriod',
  'workingHoursPeriodType',
  'userID',
  'jobTitleTypeID',
  'workingTimeModelID',
  'employmentTypeID',
  'createdAt',
  'updatedAt',
] as const;

export type WorkingContract = SelectionSet<
  Schema['WorkingContract']['type'],
  typeof WorkingContractSelectionSet
>;

export type CreateWorkingContractInput =
  Schema['WorkingContract']['createType'];
export type UpdateWorkingContractInput =
  Schema['WorkingContract']['updateType'];

export const WorkingContractTypeKeys: TypeKeysEnum<WorkingContract> = {
  id: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.id,
  },
  workingContractName: {
    type: 'string',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: true,
    formatter: (d) => d.workingContractName,
  },
  description: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.description ?? '',
  },
  workingContractStatus: {
    type: 'enum',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.workingContractStatus,
  },
  workingContractStartDate: {
    type: 'date',
    isArray: false,
    isRequired: false,
    isSortable: true,
    isSearchable: false,
    formatter: (d) =>
      d.workingContractStartDate
        ? utils.dates.getDateInGermanFormat(
            new Date(d.workingContractStartDate),
          )
        : '',
  },
  workingContractEndDate: {
    type: 'date',
    isArray: false,
    isRequired: false,
    isSortable: true,
    isSearchable: false,
    formatter: (d) =>
      d.workingContractEndDate
        ? utils.dates.getDateInGermanFormat(new Date(d.workingContractEndDate))
        : '',
  },
  salaryAmount: {
    type: 'integer',
    isArray: false,
    isRequired: false,
    isSortable: true,
    isSearchable: false,
    formatter: (d) => d.salaryAmount?.toString() ?? '',
  },
  salaryCurrency: {
    type: 'string',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.salaryCurrency ?? '',
  },
  salaryPaymentFrequency: {
    type: 'enum',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.salaryPaymentFrequency ?? '',
  },
  hasTrialPeriod: {
    type: 'boolean',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.hasTrialPeriod.toString(),
  },
  trialPeriodEndDate: {
    type: 'date',
    isArray: false,
    formatter: (d) =>
      d.trialPeriodEndDate
        ? utils.dates.getDateInGermanFormat(new Date(d.trialPeriodEndDate))
        : '',
    isRequired: false,
    isSortable: false,
    isSearchable: false,
  },
  workingTimeMode: {
    type: 'enum',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.workingTimeMode ?? '',
  },
  workingHoursPerPeriod: {
    type: 'integer',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.workingHoursPerPeriod?.toString() ?? '',
  },
  workingHoursPeriodType: {
    type: 'enum',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.workingHoursPeriodType ?? '',
  },
  userID: {
    type: 'id',
    isArray: false,
    isRequired: true,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.userID,
  },
  jobTitleTypeID: {
    type: 'id',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.jobTitleTypeID ?? '',
  },
  workingTimeModelID: {
    type: 'id',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.workingTimeModelID ?? '',
  },
  employmentTypeID: {
    type: 'id',
    isArray: false,
    isRequired: false,
    isSortable: false,
    isSearchable: false,
    formatter: (d) => d.employmentTypeID ?? '',
  },
  createdAt: {
    type: 'datetime',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) =>
      utils.dates.getDateAndTimeInGermanFromAWSDateTimeFormat(d.createdAt) +
      ' Uhr',
  },
  updatedAt: {
    type: 'datetime',
    isArray: false,
    isRequired: true,
    isSortable: true,
    isSearchable: false,
    formatter: (d) =>
      utils.dates.getDateAndTimeInGermanFromAWSDateTimeFormat(d.updatedAt) +
      ' Uhr',
  },
};

export const isKeyOfWorkingContract = (
  key: string,
): key is keyof WorkingContract => key in WorkingContractTypeKeys;
