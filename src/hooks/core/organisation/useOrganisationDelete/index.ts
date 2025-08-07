import { useMutation } from '@tanstack/react-query';

import { QueryKeys, queryClient } from 'queryClient';
import { Organisation } from 'types';

import { deleteOrganisation } from '../../../../modules/settings/organisation/api';

const useOrganisationDelete = () => {
  const queryKey = [QueryKeys.Organisations];

  // const deleteContactMutation = useContactDelete();

  const deleteMutation = useMutation({
    mutationFn: deleteOrganisation,
    // When mutate is called:
    onMutate: async (organisationToDelete) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey });

      // Snapshot the previous value
      const previousOrganisations =
        queryClient.getQueryData<Organisation[]>(queryKey);

      // Optimistically update to the new value
      if (previousOrganisations) {
        queryClient.setQueryData(
          queryKey,
          previousOrganisations.filter((u) => u.id !== organisationToDelete.id),
        );
      }

      // Return a context with the previous and new organisation
      return {
        previousOrganisations,
      };
    },
    // If the mutation fails, use the context we returned above
    onError: (err, organisationToDelete, context) => {
      console.error('Error deleting record:', err, organisationToDelete);
      if (context?.previousOrganisations) {
        queryClient.setQueryData(queryKey, context.previousOrganisations);
      }
    },
    // Always refetch after error or success:
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  return deleteMutation;
};

export default useOrganisationDelete;
