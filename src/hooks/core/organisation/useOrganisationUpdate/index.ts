import { useMutation } from '@tanstack/react-query';

import { QueryKeys, queryClient } from 'queryClient';
import { Organisation } from 'types';

import { updateOrganisation } from '../../../../modules/settings/organisation/api';

const useOrganisationUpdate = () => {
  const queryKey = [QueryKeys.Organisations];

  const updateMutation = useMutation({
    mutationFn: updateOrganisation,
    // When mutate is called:
    onMutate: async (newOrganisation) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey });

      // Snapshot the previous value
      const previousOrganisations =
        queryClient.getQueryData<Organisation[]>(queryKey);

      // Optimistically update to the new value
      if (previousOrganisations) {
        queryClient.setQueryData(
          queryKey,
          previousOrganisations.map((u) =>
            u.id === newOrganisation.id ? newOrganisation : u,
          ),
        );
      }

      // Also update the individual organisation read query
      const individualQueryKey = [QueryKeys.Organisations, newOrganisation.id];
      queryClient.setQueryData(individualQueryKey, newOrganisation);

      // Return a context with the previous and new absence
      return {
        previousOrganisations,
      };
    },
    // If the mutation fails, use the context we returned above
    onError: (err, newOrganisation, context) => {
      console.error('Error updating record:', err, newOrganisation);
      if (context?.previousOrganisations) {
        queryClient.setQueryData(queryKey, context.previousOrganisations);
      }
    },
    // Always refetch after error or success:
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  return updateMutation;
};

export default useOrganisationUpdate;
