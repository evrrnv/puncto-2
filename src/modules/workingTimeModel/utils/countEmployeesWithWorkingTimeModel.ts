import {
  UserType,
  WorkingContractConditionsDataType,
} from '@/modules/timesheet/types';

export function countEmployeesWithWorkingTimeModel({
  users,
  contracts,
  workingTimeModelId,
}: {
  users: UserType[];
  contracts: WorkingContractConditionsDataType[];
  workingTimeModelId: string;
}) {
  // let count = 0;

  // users.forEach((user) => {
  //   const hasMatchingContract = user.assignedWorkingContractConditionsId.some(
  //     (contractId) => {
  //       const contract = contracts.find((c) => c.id === contractId);
  const contractMap = new Map(
    contracts.map((contract) => [contract.id, contract]),
  );

  let count = 0;

  users.forEach((user) => {
    const hasMatchingContract = user.assignedWorkingContractConditionsId.some(
      (contractId) => {
        const contract = contractMap.get(contractId);

        return contract?.workingTimeModelId === workingTimeModelId;
      },
    );
    if (hasMatchingContract) {
      count++;
    }
  });

  return count;
}
