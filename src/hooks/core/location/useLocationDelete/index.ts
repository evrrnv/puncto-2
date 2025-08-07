import { useMutation } from '@tanstack/react-query';

import { QueryKeys, queryClient } from 'queryClient';
import { Location } from 'types';

import { deleteLocation } from '../../../../modules/settings/organisation/api';

const useLocationDelete = () => {
  const queryKey = [QueryKeys.Locations];

  // const deleteContactMutation = useContactDelete();

  const deleteMutation = useMutation({
    mutationFn: deleteLocation,
    // When mutate is called:
    onMutate: async (locationToDelete) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey });

      // Snapshot the previous value
      const previousLocations = queryClient.getQueryData<Location[]>(queryKey);

      // Optimistically update to the new value
      if (previousLocations) {
        queryClient.setQueryData(
          queryKey,
          previousLocations.filter((u) => u.id !== locationToDelete.id),
        );
      }

      // Return a context with the previous and new location
      return {
        previousLocations,
      };
    },
    // If the mutation fails, use the context we returned above
    onError: (err, locationToDelete, context) => {
      console.error('Error deleting record:', err, locationToDelete);
      if (context?.previousLocations) {
        queryClient.setQueryData(queryKey, context.previousLocations);
      }
    },
    // Always refetch after error or success:
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  return deleteMutation;
};

export default useLocationDelete;
