import {
  UserType,
  WorkingContractConditionsDataType,
} from '@/modules/timesheet/types';

export function getFilteredUsersByWorkingTimeModel(
  userData: UserType[],
  WorkingContractConditionsData: WorkingContractConditionsDataType[],
  workingTimeModelId?: string,
) {
  if (!workingTimeModelId) return userData;

  const relevantIds = new Set(
    WorkingContractConditionsData.filter(
      (wcc) => wcc.workingTimeModelId === workingTimeModelId,
    ).map((wcc) => wcc.id),
  );

  return userData.filter((user) =>
    user.assignedWorkingContractConditionsId?.some((id) => relevantIds.has(id)),
  );
}
