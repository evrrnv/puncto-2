import { createContext } from 'react';

import { CurrentData, Organisation, User } from 'types';

interface DataContextProps {
  user: User | null;
  setUser: (value: User | null) => void;
  location: Location | null;
  setLocation: (value: Location | null) => void;
  organisation: Organisation | null;
  setOrganisation: (value: Organisation | null) => void;
  isLoadingStateEntities: boolean;
  setIsLoadingStateEntities: (value: boolean) => void;
  isLoadingCurrentData: boolean;
  setIsLoadingCurrentData: (value: boolean) => void;
  currentData: CurrentData | null;
  setCurrentData: (value: CurrentData | null) => void;
}

const DataContext = createContext<DataContextProps>({
  isLoadingStateEntities: false,
  setIsLoadingStateEntities: () => {},
  isLoadingCurrentData: false,
  setIsLoadingCurrentData: () => {},
  user: null,
  setUser: () => {},
  location: null,
  setLocation: () => {},
  organisation: null,
  setOrganisation: () => {},
  currentData: null,
  setCurrentData: () => {},
});

export default DataContext;
