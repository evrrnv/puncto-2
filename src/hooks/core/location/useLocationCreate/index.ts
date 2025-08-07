import { useMutation } from '@tanstack/react-query';

import { QueryKeys, queryClient } from 'queryClient';
import { Location } from 'types';

import { createLocation } from '../../../../modules/settings/organisation/api';

const useLocationCreate = () => {
  const queryKey = [QueryKeys.Locations];

  const createMutation = useMutation({
    mutationFn: createLocation,
    // When mutate is called:
    onMutate: async (newLocation) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey });

      // Snapshot the previous value
      const previousLocations = queryClient.getQueryData<Location[]>(queryKey);

      // Optimistically update to the new value
      if (previousLocations) {
        queryClient.setQueryData(queryKey, [newLocation, ...previousLocations]);
      }

      // Return a context object with the snapshotted value
      return { previousLocations };
    },
    // If the mutation fails,
    // use the context returned from onMutate to rollback
    onError: (err, newLocation, context) => {
      console.error('Error saving record:', err, newLocation);
      if (context?.previousLocations) {
        queryClient.setQueryData(queryKey, context.previousLocations);
      }
    },
    // Always refetch after error or success:
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  return createMutation;
};

export default useLocationCreate;
