import { client } from 'queryClient';
import {
  CreateUserInput,
  UpdateUserInput,
  User,
  UserSelectionSet,
  CreateOrganisationInput,
  UpdateOrganisationInput,
  Organisation,
  OrganisationSelectionSet,
} from 'types';

// User API
export const getUserList = async (
  nextTokenParam: string | null = null,
  prevUserList: User[] = [],
): Promise<User[]> => {
  const { data, nextToken } = await client.models.User.list({
    limit: 200,
    nextToken: nextTokenParam,
    selectionSet: UserSelectionSet,
  });
  const userList = [...prevUserList, ...data];

  return nextToken ? getUserList(nextToken, userList) : userList;
};

export const getUser = async (id: string): Promise<User | null> => {
  const { data } = await client.models.User.get(
    {
      id,
    },
    {
      selectionSet: UserSelectionSet,
    },
  );

  return data;
};

export const createUser = async (input: CreateUserInput) => {
  const { data } = await client.models.User.create(input);

  if (!data) return null;

  const user = await getUser(data.id);

  return user;
};

export const updateUser = async (input: UpdateUserInput) => {
  const { data } = await client.models.User.update(input);

  if (!data) return null;

  const user = await getUser(data.id);

  return user;
};
export const deleteUser = async (user: User) => {
  const { data } = await client.models.User.delete({
    id: user.id,
  });

  if (!data) return null;

  return user;
};
export const isUserUsed = (user: User): boolean => {
  console.log('isUserUsed', user);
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
