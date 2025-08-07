import { useMemo } from 'react';

import { useQuery } from '@tanstack/react-query';

import { QueryKeys } from 'queryClient';

import { getUserList } from '../../../../modules/settings/employee/api';
import useUserListFilterAndSort from '../useUserListFilterAndSort';

const useUserList = (filter = true) => {
  const filterAndSortUsers = useUserListFilterAndSort(filter);

  const queryKey = [QueryKeys.Users];

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: async () => {
      const queryResult = await getUserList();
      return queryResult;
    },
    staleTime: 1000 * 60 * 15, // 15 minutes
    gcTime: 1000 * 60 * 60, // 1 hour
  });

  const userList = useMemo(
    () => (data ? filterAndSortUsers(data) : []),
    [data, filterAndSortUsers],
  );

  return {
    userList,
    isLoading,
  };
};

export default useUserList;
