import { useMemo } from 'react';

import { useQuery } from '@tanstack/react-query';

import { QueryKeys } from 'queryClient';

import { getOrganisationList } from '../../../../modules/settings/organisation/api';
import useOrganisationListFilterAndSort from '../useOrganisationListFilterAndSort';

const useOrganisationList = (filter = true) => {
  const filterAndSortOrganisations = useOrganisationListFilterAndSort(filter);

  const queryKey = [QueryKeys.Organisations];

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: async () => {
      const queryResult = await getOrganisationList();
      return queryResult;
    },
    staleTime: 1000 * 60 * 15, // 15 minutes
    gcTime: 1000 * 60 * 60, // 1 hour
  });

  const organisationList = useMemo(
    () => (data ? filterAndSortOrganisations(data) : []),
    [data, filterAndSortOrganisations],
  );

  return {
    organisationList,
    isLoading,
  };
};

export default useOrganisationList;
