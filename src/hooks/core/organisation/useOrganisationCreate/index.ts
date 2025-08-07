import { useMutation } from '@tanstack/react-query';

import { QueryKeys, queryClient } from 'queryClient';
import { Organisation } from 'types';

import { createOrganisation } from '../../../../modules/settings/organisation/api';

const useOrganisationCreate = () => {
  const queryKey = [QueryKeys.Organisations];

  const createMutation = useMutation({
    mutationFn: createOrganisation,
    // When mutate is called:
    onMutate: async (newOrganisation) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey });

      // Snapshot the previous value
      const previousOrganisations =
        queryClient.getQueryData<Organisation[]>(queryKey);

      // Optimistically update to the new value
      if (previousOrganisations) {
        queryClient.setQueryData(queryKey, [
          newOrganisation,
          ...previousOrganisations,
        ]);
      }

      // Return a context object with the snapshotted value
      return { previousOrganisations };
    },
    // If the mutation fails,
    // use the context returned from onMutate to rollback
    onError: (err, newOrganisation, context) => {
      console.error('Error saving record:', err, newOrganisation);
      if (context?.previousOrganisations) {
        queryClient.setQueryData(queryKey, context.previousOrganisations);
      }
    },
    // Always refetch after error or success:
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  return createMutation;
};

export default useOrganisationCreate;
