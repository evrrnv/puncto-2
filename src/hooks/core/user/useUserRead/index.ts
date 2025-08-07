import { useEffect } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

import { useDataContext } from 'hooks';
import { QueryKeys } from 'queryClient';

import { getUser } from '../../../../modules/settings/employee/api';

type UserReadParamsType = {
  userID: string;
};

const useUserRead = (userIDParam?: string) => {
  const dataContext = useDataContext();

  const { userID } = useParams<UserReadParamsType>();

  console.log('Loading user with ID: ', userID);

  const userIDValue = userIDParam ?? userID;

  const { data: user, isLoading } = useQuery({
    queryKey: [QueryKeys.Users, userIDValue],
    queryFn: async () => {
      if (!userIDValue) return null;
      dataContext.setIsLoadingCurrentData(true);

      const userFromAPI = await getUser(userIDValue);

      dataContext.setIsLoadingCurrentData(false);
      return userFromAPI;
    },
    staleTime: 1000 * 60 * 15, // 15 minutes
    gcTime: 1000 * 60 * 60, // 1 hour
  });

  useEffect(() => {
    if (!userIDValue || !user) {
      dataContext.setCurrentData(null);
    } else {
      dataContext.setCurrentData({
        id: user.id,
        name: user.id,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userIDValue, user]);

  return {
    userID,
    user: user ?? null,
    isLoading,
  };
};

export default useUserRead;
