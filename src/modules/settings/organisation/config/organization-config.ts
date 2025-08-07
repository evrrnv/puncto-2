import {
  ActivityTypesType,
  Branch,
  DayTypeOptionsType,
  GenderType,
  OrganisationType,
  TaskType,
  WorkingTimeModelType,
} from '../../../timesheet/types';

export const getOrganisationGeneralInformationConfig = (
  data: OrganisationType,
) => ({
  defaultValues: {
    name: data?.name || '',
    description: data?.description || '',
    industry: data?.industry || '',
  },
});

export const getOrganisationTimetrackingConfig = (data: OrganisationType) => ({
  defaultValues: {
    automaticWorkingTimeApproval:
      data?.timetrackingConfig?.automaticWorkingTimeApproval ?? true,
    showDayCommentField: data?.timetrackingConfig?.showDayCommentField ?? false,
  },
});

export const getOrganisationGeneralSettingsConfig = (
  data: OrganisationType,
) => ({
  defaultValues: {
    currency: data?.currency || '',
    timezone: data?.timezone || '',
    weekConfig: data?.weekConfig ?? '',
    lang: data?.lang || '',
  },
});

export const getOrganisationLegalConfig = (data: Branch) => ({
  defaultValues: {
    isHeadquarters: data?.legal.isHeadquarters || false,
    managingDirectorFirstName: data?.legal.managingDirectorFirstName || '',
    managingDirectorLastName: data?.legal.managingDirectorLastName || '',
    legalName: data?.legal.legalForm || '',
    legalForm: data?.legal.legalForm || '',
    registrationNumber: data?.legal.registrationNumber || '',
    vatId: data?.legal.vatId || '',
  },
});

export const getOrganisationContactConfig = (data: Branch) => ({
  defaultValues: {
    contactPersonFirstName: data?.contact.contactPersonFirstName || '',
    contactPersonLastName: data?.contact.contactPersonLastName || '',
    phone: data?.contact.phone || '',
    email: data?.contact.email || '',
    website: data?.contact.website || '',
  },
});

export const getTaskConfig = (data: TaskType) => ({
  defaultValues: {
    assignment: data?.assignment || '',
    validity: data?.validity || '',
    isActive: data?.isActive || false,
  },
});

export const getActivityTypeConfig = (data: ActivityTypesType) => ({
  defaultValues: {
    label: data?.label || '',
    type: data?.type || 'work',
    billable: data?.billable || false,
    comment: data?.showActivityCommentTextarea || false,
    task: data?.showActivityTaskSelectField || false,
    isActive: true,
  },
});

export const getDayCategoryConfig = (data: DayTypeOptionsType) => ({
  defaultValues: {
    label: data?.label || '',
    value: data?.id || 'X7wUz_qV30a2kR0N49Adj',
    billable: data?.billable || false,
    isActive: true,
  },
});

// This is not used anywhere
export const getGenderTypeConfig = (data: GenderType) => ({
  defaultValues: {
    label: data?.label || '',
    isActive: true,
  },
});

export const getOrganisationWorkingTimeModelConfig = (
  data: WorkingTimeModelType,
) => ({
  defaultValues: {
    workingTimeModelName: data?.workingTimeModelName || '',
    description: data?.description || '',
    workingTimeModelIsActive: data?.workingTimeModelIsActive ?? true,
    workingTimeModelDays: data?.workingTimeModelDays || [],
    employeesSelection: [],
  },
});
