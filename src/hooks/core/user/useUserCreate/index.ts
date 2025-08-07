import { useMutation } from '@tanstack/react-query';

import { QueryKeys, queryClient } from 'queryClient';
import { User } from 'types';

import { createUser } from '../../../../modules/settings/employee/api';

const useUserCreate = () => {
  const queryKey = [QueryKeys.Users];

  const createMutation = useMutation({
    mutationFn: createUser,
    // When mutate is called:
    onMutate: async (newUser) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey });

      // Snapshot the previous value
      const previousUsers = queryClient.getQueryData<User[]>(queryKey);

      // Optimistically update to the new value
      if (previousUsers) {
        queryClient.setQueryData(queryKey, [newUser, ...previousUsers]);
      }

      // Return a context object with the snapshotted value
      return { previousUsers };
    },
    // If the mutation fails,
    // use the context returned from onMutate to rollback
    onError: (err, newUser, context) => {
      console.error('Error saving record:', err, newUser);
      if (context?.previousUsers) {
        queryClient.setQueryData(queryKey, context.previousUsers);
      }
    },
    // Always refetch after error or success:
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  return createMutation;
};

export default useUserCreate;
