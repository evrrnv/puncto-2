import { useMutation } from '@tanstack/react-query';

import { QueryKeys, queryClient } from 'queryClient';
import { User } from 'types';

import { updateUser } from '../../../../modules/settings/employee/api';

const useUserUpdate = () => {
  const queryKey = [QueryKeys.Users];

  const updateMutation = useMutation({
    mutationFn: updateUser,
    // When mutate is called:
    onMutate: async (newUser) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey });

      // Snapshot the previous value
      const previousUsers = queryClient.getQueryData<User[]>(queryKey);

      // Optimistically update to the new value
      if (previousUsers) {
        queryClient.setQueryData(
          queryKey,
          previousUsers.map((u) => (u.id === newUser.id ? newUser : u)),
        );
      }

      // Also update the individual user read query
      const individualQueryKey = [QueryKeys.Users, newUser.id];
      queryClient.setQueryData(individualQueryKey, newUser);

      // Return a context with the previous and new absence
      return {
        previousUsers,
      };
    },
    // If the mutation fails, use the context we returned above
    onError: (err, newUser, context) => {
      console.error('Error updating record:', err, newUser);
      if (context?.previousUsers) {
        queryClient.setQueryData(queryKey, context.previousUsers);
      }
    },
    // Always refetch after error or success:
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  return updateMutation;
};

export default useUserUpdate;
