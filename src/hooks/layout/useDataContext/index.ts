import { useContext } from 'react';

import DataContext from '../../../context/data-context';

function useDataContext() {
  return useContext(DataContext);
}

export default useDataContext;
