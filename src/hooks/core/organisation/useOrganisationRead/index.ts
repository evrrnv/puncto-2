import { useEffect } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

import { useDataContext } from 'hooks';
import { QueryKeys } from 'queryClient';

import { getOrganisation } from '../../../../modules/settings/organisation/api';

type OrganisationReadParamsType = {
  organisationID: string;
};

const useOrganisationRead = (organisationIDParam?: string) => {
  const dataContext = useDataContext();

  const { organisationID } = useParams<OrganisationReadParamsType>();

  console.log('Loading organisation with ID: ', organisationID);

  const organisationIDValue = organisationIDParam ?? organisationID;

  const { data: organisation, isLoading } = useQuery({
    queryKey: [QueryKeys.Organisations, organisationIDValue],
    queryFn: async () => {
      if (!organisationIDValue) return null;
      dataContext.setIsLoadingCurrentData(true);

      const organisationFromAPI = await getOrganisation(organisationIDValue);

      dataContext.setIsLoadingCurrentData(false);
      return organisationFromAPI;
    },
    staleTime: 1000 * 60 * 15, // 15 minutes
    gcTime: 1000 * 60 * 60, // 1 hour
  });

  useEffect(() => {
    if (!organisationIDValue || !organisation) {
      dataContext.setCurrentData(null);
    } else {
      dataContext.setCurrentData({
        id: organisation.id,
        name: organisation.id,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [organisationIDValue, organisation]);

  return {
    organisationID,
    organisation: organisation ?? null,
    isLoading,
  };
};

export default useOrganisationRead;
