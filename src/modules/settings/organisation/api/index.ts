import { client } from 'queryClient';
import {
  CreateLocationInput,
  UpdateLocationInput,
  Location,
  LocationSelectionSet,
  CreateOrganisationInput,
  UpdateOrganisationInput,
  Organisation,
  OrganisationSelectionSet,
} from 'types';

// Location API
export const getLocationList = async (
  nextTokenParam: string | null = null,
  prevLocationList: Location[] = [],
): Promise<Location[]> => {
  const { data, nextToken } = await client.models.Location.list({
    limit: 200,
    nextToken: nextTokenParam,
    selectionSet: LocationSelectionSet,
  });
  const locationList = [...prevLocationList, ...data];

  return nextToken ? getLocationList(nextToken, locationList) : locationList;
};

export const getLocation = async (id: string): Promise<Location | null> => {
  const { data } = await client.models.Location.get(
    {
      id,
    },
    {
      selectionSet: LocationSelectionSet,
    },
  );

  return data;
};

export const createLocation = async (input: CreateLocationInput) => {
  const { data } = await client.models.Location.create(input);

  if (!data) return null;

  const location = await getLocation(data.id);

  return location;
};

export const updateLocation = async (input: UpdateLocationInput) => {
  const { data } = await client.models.Location.update(input);

  if (!data) return null;

  const location = await getLocation(data.id);

  return location;
};
export const deleteLocation = async (location: Location) => {
  const { data } = await client.models.Location.delete({
    id: location.id,
  });

  if (!data) return null;

  return location;
};
export const isLocationUsed = (location: Location): boolean => {
  console.log('isLocationUsed', location);
  return true;
};

// Organisation API
export const getOrganisationList = async (
  nextTokenParam: string | null = null,
  prevOrganisationList: Organisation[] = [],
): Promise<Organisation[]> => {
  const { data, nextToken } = await client.models.Organisation.list({
    limit: 200,
    nextToken: nextTokenParam,
    selectionSet: OrganisationSelectionSet,
  });
  const organisationList = [...prevOrganisationList, ...data];

  return nextToken
    ? getOrganisationList(nextToken, organisationList)
    : organisationList;
};

export const getOrganisation = async (
  id: string,
): Promise<Organisation | null> => {
  const { data } = await client.models.Organisation.get(
    {
      id,
    },
    {
      selectionSet: OrganisationSelectionSet,
    },
  );

  return data;
};

export const createOrganisation = async (input: CreateOrganisationInput) => {
  const { data } = await client.models.Organisation.create(input);

  if (!data) return null;

  const organisation = await getOrganisation(data.id);

  return organisation;
};

export const updateOrganisation = async (input: UpdateOrganisationInput) => {
  const { data } = await client.models.Organisation.update(input);

  if (!data) return null;

  const organisation = await getOrganisation(data.id);

  return organisation;
};
export const deleteOrganisation = async (organisation: Organisation) => {
  const { data } = await client.models.Organisation.delete({
    id: organisation.id,
  });

  if (!data) return null;

  return organisation;
};
export const isOrganisationUsed = (organisation: Organisation): boolean => {
  console.log('isOrganisationUsed', organisation);
  return true;
};
