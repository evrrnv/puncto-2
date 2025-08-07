import { useCallback, useMemo } from 'react';

import { useListQueryParams } from 'hooks';
import {
  SortDirection,
  Location,
  LocationTypeKeys,
  isKeyOfLocation,
} from 'types';
import {
  FilterField,
  filterEntities,
  filterEntityByField,
  getComparisonType,
  getSearchFields,
  getSortFields,
  sortEntities,
  sortEntitiesByField,
} from 'utils/tables';

const searchFields = getSearchFields<Location>(LocationTypeKeys);

const useLocationListFilterAndSort = (filter = true) => {
  const searchParams = useListQueryParams();

  const filterFields: FilterField<Location>[] = useMemo(() => {
    const defaultFilters: Partial<Record<keyof Location, string>> = {};

    const filters: FilterField<Location>[] = Array.from(
      searchParams.entries(),
    ).map(([field, value]) => ({
      field: field as keyof Location,
      value,
      comparisonType: getComparisonType(searchParams, field),
    }));

    const defaultFilterFields: FilterField<Location>[] = Object.entries(
      defaultFilters,
    )
      .filter(
        ([key, value]) =>
          value !== undefined &&
          !filters.some((filterField) => filterField.field === key),
      )
      .map(([field, value]) => ({
        field: field as keyof Location,
        value,
        comparisonType: getComparisonType(searchParams, field),
      }));

    const allFilters = [...filters, ...defaultFilterFields];

    return allFilters;
  }, [searchParams]);

  const sortFields = useMemo(() => {
    const defaultSorts: Partial<Record<keyof Location, SortDirection>> = {
      createdAt: SortDirection.asc,
    };

    return getSortFields<Location>(
      searchParams.get('sort'),
      defaultSorts,
      isKeyOfLocation,
    );
  }, [searchParams]);

  const filterAndSortLocations = useCallback(
    (
      locationList: Location[],
      customSortFunctions: Partial<
        Record<
          keyof Location,
          (a: Location, b: Location, direction: SortDirection) => number
        >
      > = {},
      customFilterFunctions: Partial<
        Record<keyof Location, (entity: Location, value: string) => boolean>
      > = {},
    ) =>
      sortEntities<Location>(
        filter
          ? filterEntities<Location>(
              locationList,
              filterFields,
              searchFields,
              null,
              filterEntityByField<Location>,
              LocationTypeKeys,
              customFilterFunctions,
            )
          : locationList,
        sortFields,
        sortEntitiesByField<Location>,
        LocationTypeKeys,
        customSortFunctions,
      ).map((location) => ({
        ...location,
        updatedAt: new Date(
          new Date(location.updatedAt ?? new Date().getTime()).getTime() + 1000,
        ).toISOString(),
      })),
    [filter, filterFields, sortFields],
  );

  return filterAndSortLocations;
};

export default useLocationListFilterAndSort;
