import { useMemo } from 'react';

import { useQuery } from '@tanstack/react-query';

import { QueryKeys } from 'queryClient';

import { getLocationList } from '../../../../modules/settings/organisation/api';
import useLocationListFilterAndSort from '../useLocationListFilterAndSort';

const useLocationList = (filter = true) => {
  const filterAndSortLocations = useLocationListFilterAndSort(filter);

  const queryKey = [QueryKeys.Locations];

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: async () => {
      const queryResult = await getLocationList();
      return queryResult;
    },
    staleTime: 1000 * 60 * 15, // 15 minutes
    gcTime: 1000 * 60 * 60, // 1 hour
  });

  const locationList = useMemo(
    () => (data ? filterAndSortLocations(data) : []),
    [data, filterAndSortLocations],
  );

  return {
    locationList,
    isLoading,
  };
};

export default useLocationList;
