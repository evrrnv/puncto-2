import { useCallback, useMemo } from 'react';

import { useListQueryParams } from 'hooks';
import {
  SortDirection,
  Organisation,
  OrganisationTypeKeys,
  isKeyOfOrganisation,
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

const searchFields = getSearchFields<Organisation>(OrganisationTypeKeys);

const useOrganisationListFilterAndSort = (filter = true) => {
  const searchParams = useListQueryParams();

  const filterFields: FilterField<Organisation>[] = useMemo(() => {
    const defaultFilters: Partial<Record<keyof Organisation, string>> = {};

    const filters: FilterField<Organisation>[] = Array.from(
      searchParams.entries(),
    ).map(([field, value]) => ({
      field: field as keyof Organisation,
      value,
      comparisonType: getComparisonType(searchParams, field),
    }));

    const defaultFilterFields: FilterField<Organisation>[] = Object.entries(
      defaultFilters,
    )
      .filter(
        ([key, value]) =>
          value !== undefined &&
          !filters.some((filterField) => filterField.field === key),
      )
      .map(([field, value]) => ({
        field: field as keyof Organisation,
        value,
        comparisonType: getComparisonType(searchParams, field),
      }));

    const allFilters = [...filters, ...defaultFilterFields];

    return allFilters;
  }, [searchParams]);

  const sortFields = useMemo(() => {
    const defaultSorts: Partial<Record<keyof Organisation, SortDirection>> = {
      createdAt: SortDirection.asc,
    };

    return getSortFields<Organisation>(
      searchParams.get('sort'),
      defaultSorts,
      isKeyOfOrganisation,
    );
  }, [searchParams]);

  const filterAndSortOrganisations = useCallback(
    (
      organisationList: Organisation[],
      customSortFunctions: Partial<
        Record<
          keyof Organisation,
          (a: Organisation, b: Organisation, direction: SortDirection) => number
        >
      > = {},
      customFilterFunctions: Partial<
        Record<
          keyof Organisation,
          (entity: Organisation, value: string) => boolean
        >
      > = {},
    ) =>
      sortEntities<Organisation>(
        filter
          ? filterEntities<Organisation>(
              organisationList,
              filterFields,
              searchFields,
              null,
              filterEntityByField<Organisation>,
              OrganisationTypeKeys,
              customFilterFunctions,
            )
          : organisationList,
        sortFields,
        sortEntitiesByField<Organisation>,
        OrganisationTypeKeys,
        customSortFunctions,
      ).map((organisation) => ({
        ...organisation,
        updatedAt: new Date(
          new Date(organisation.updatedAt ?? new Date().getTime()).getTime() + 1000,
        ).toISOString(),
      })),
    [filter, filterFields, sortFields],
  );

  return filterAndSortOrganisations;
};

export default useOrganisationListFilterAndSort;
