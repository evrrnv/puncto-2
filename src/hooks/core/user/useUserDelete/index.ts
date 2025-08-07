import { useMutation } from '@tanstack/react-query';

import { QueryKeys, queryClient } from 'queryClient';
import { User } from 'types';

import { deleteUser } from '../../../../modules/settings/employee/api';

const useUserDelete = () => {
  const queryKey = [QueryKeys.Users];

  // const deleteContactMutation = useContactDelete();

  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    // When mutate is called:
    onMutate: async (userToDelete) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey });

      // Snapshot the previous value
      const previousUsers = queryClient.getQueryData<User[]>(queryKey);

      // Optimistically update to the new value
      if (previousUsers) {
        queryClient.setQueryData(
          queryKey,
          previousUsers.filter((u) => u.id !== userToDelete.id),
        );
      }

      // Return a context with the previous and new user
      return {
        previousUsers,
      };
    },
    // If the mutation fails, use the context we returned above
    onError: (err, userToDelete, context) => {
      console.error('Error deleting record:', err, userToDelete);
      if (context?.previousUsers) {
        queryClient.setQueryData(queryKey, context.previousUsers);
      }
    },
    // Always refetch after error or success:
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  return deleteMutation;
};

export default useUserDelete;
