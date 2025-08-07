import { useContext } from 'react';

import WorkingTimeModelContext from '../context/WorkingTimeModelContext';

export const useWorkingTimeModel = () => {
  const context = useContext(WorkingTimeModelContext);

  if (!context) {
    throw new Error(
      'useWorkingTimeModel must be used within a WorkingTimeModelProvider',
    );
  }
  return context;
};
