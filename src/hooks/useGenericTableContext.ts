import { useContext } from 'react';

import GenericTableContext from '../context/GenericTableContext';

export const useGenericTableContext = () => {
  const context = useContext(GenericTableContext);

  if (!context) {
    throw new Error(
      'useGenericTableContext must be used within a GenericTableProvider',
    );
  }

  return context;
};
