import { useMutation } from '@tanstack/react-query';

import { QueryKeys, queryClient } from 'queryClient';
import { Location } from 'types';

import { updateLocation } from '../../../../modules/settings/organisation/api';

const useLocationUpdate = () => {
  const queryKey = [QueryKeys.Locations];

  const updateMutation = useMutation({
    mutationFn: updateLocation,
    // When mutate is called:
    onMutate: async (newLocation) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey });

      // Snapshot the previous value
      const previousLocations = queryClient.getQueryData<Location[]>(queryKey);

      // Optimistically update to the new value
      if (previousLocations) {
        queryClient.setQueryData(
          queryKey,
          previousLocations.map((u) =>
            u.id === newLocation.id ? newLocation : u,
          ),
        );
      }

      // Also update the individual location read query
      const individualQueryKey = [QueryKeys.Locations, newLocation.id];
      queryClient.setQueryData(individualQueryKey, newLocation);

      // Return a context with the previous and new absence
      return {
        previousLocations,
      };
    },
    // If the mutation fails, use the context we returned above
    onError: (err, newLocation, context) => {
      console.error('Error updating record:', err, newLocation);
      if (context?.previousLocations) {
        queryClient.setQueryData(queryKey, context.previousLocations);
      }
    },
    // Always refetch after error or success:
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  return updateMutation;
};

export default useLocationUpdate;
