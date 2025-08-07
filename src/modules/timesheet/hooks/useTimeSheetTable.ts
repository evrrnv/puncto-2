import { useContext } from 'react';

import TimeSheetContext from '../context/TimeSheetContext';

export const useTimeSheetTable = (userId?: string) => {
  const context = useContext(TimeSheetContext);

  if (!context) {
    throw new Error(
      'useTimeSheetTable must be used within a TimeSheetProvider',
    );
  }

  // Return context with userId for proper data filtering
  return {
    ...context,
    userId,
  };
};
