import { useEffect } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

import { useDataContext } from 'hooks';
import { QueryKeys } from 'queryClient';

import { getLocation } from '../../../../modules/settings/organisation/api';

type LocationReadParamsType = {
  locationID: string;
};

const useLocationRead = (locationIDParam?: string) => {
  const dataContext = useDataContext();

  const { locationID } = useParams<LocationReadParamsType>();

  console.log('Loading location with ID: ', locationID);

  const locationIDValue = locationIDParam ?? locationID;

  const { data: location, isLoading } = useQuery({
    queryKey: [QueryKeys.Locations, locationIDValue],
    queryFn: async () => {
      if (!locationIDValue) return null;
      dataContext.setIsLoadingCurrentData(true);

      const locationFromAPI = await getLocation(locationIDValue);

      dataContext.setIsLoadingCurrentData(false);
      return locationFromAPI;
    },
    staleTime: 1000 * 60 * 15, // 15 minutes
    gcTime: 1000 * 60 * 60, // 1 hour
  });

  useEffect(() => {
    if (!locationIDValue || !location) {
      dataContext.setCurrentData(null);
    } else {
      dataContext.setCurrentData({
        id: location.id,
        name: location.id,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locationIDValue, location]);

  return {
    locationID,
    location: location ?? null,
    isLoading,
  };
};

export default useLocationRead;
