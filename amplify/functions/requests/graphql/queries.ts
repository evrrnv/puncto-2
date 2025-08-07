/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "./API";
type GeneratedQuery<InputType, OutputType> = string & {
  __generatedQueryInput: InputType;
  __generatedQueryOutput: OutputType;
};

export const addCognitoUser = /* GraphQL */ `query AddCognitoUser(
  $email: String!
  $firstName: String!
  $groups: [String!]!
  $lastName: String!
  $phone: String!
  $salutation: String!
  $temporaryPassword: String!
  $userID: ID!
  $username: String!
) {
  addCognitoUser(
    email: $email
    firstName: $firstName
    groups: $groups
    lastName: $lastName
    phone: $phone
    salutation: $salutation
    temporaryPassword: $temporaryPassword
    userID: $userID
    username: $username
  ) {
    createDate
    customUsername
    email
    emailVerified
    enabled
    fax
    firstName
    group
    groups {
      CreationDate
      Description
      GroupName
      LastModifiedDate
      Precedence
      UserPoolId
      __typename
    }
    lastName
    phone
    salutation
    userID
    userSUB
    userStatus
    username
    __typename
  }
}
` as GeneratedQuery<
  APITypes.AddCognitoUserQueryVariables,
  APITypes.AddCognitoUserQuery
>;
export const blockCognitoUser = /* GraphQL */ `query BlockCognitoUser($blocked: Boolean!, $username: String!) {
  blockCognitoUser(blocked: $blocked, username: $username) {
    createDate
    customUsername
    email
    emailVerified
    enabled
    fax
    firstName
    group
    groups {
      CreationDate
      Description
      GroupName
      LastModifiedDate
      Precedence
      UserPoolId
      __typename
    }
    lastName
    phone
    salutation
    userID
    userSUB
    userStatus
    username
    __typename
  }
}
` as GeneratedQuery<
  APITypes.BlockCognitoUserQueryVariables,
  APITypes.BlockCognitoUserQuery
>;
export const deleteCognitoUser = /* GraphQL */ `query DeleteCognitoUser($username: String!) {
  deleteCognitoUser(username: $username) {
    createDate
    customUsername
    email
    emailVerified
    enabled
    fax
    firstName
    group
    groups {
      CreationDate
      Description
      GroupName
      LastModifiedDate
      Precedence
      UserPoolId
      __typename
    }
    lastName
    phone
    salutation
    userID
    userSUB
    userStatus
    username
    __typename
  }
}
` as GeneratedQuery<
  APITypes.DeleteCognitoUserQueryVariables,
  APITypes.DeleteCognitoUserQuery
>;
export const getUser = /* GraphQL */ `query GetUser($id: ID!) {
  getUser(id: $id) {
    aboutMe
    avatar {
      bucket
      extension
      fromDatabase
      isSafeSearch
      key
      preview
      processing
      region
      s3ResourceID
      safeSearchRequestSuccess
      size
      type
      uploadStatus
      uploading
      __typename
    }
    cognitoUser {
      createDate
      customUsername
      email
      emailVerified
      enabled
      fax
      firstName
      group
      lastName
      phone
      salutation
      userID
      userSUB
      userStatus
      username
      __typename
    }
    cognitoUserGroup {
      CreationDate
      Description
      GroupName
      LastModifiedDate
      Precedence
      UserPoolId
      __typename
    }
    createdAt
    email
    firstName
    id
    isUserActive
    lastActive
    lastName
    owner
    phone
    salutation
    updatedAt
    userSUB
    userSettings {
      tableSpacing
      tableTheme
      __typename
    }
    username
    __typename
  }
}
` as GeneratedQuery<APITypes.GetUserQueryVariables, APITypes.GetUserQuery>;
export const listCognitoUsers = /* GraphQL */ `query ListCognitoUsers {
  listCognitoUsers {
    createDate
    customUsername
    email
    emailVerified
    enabled
    fax
    firstName
    group
    groups {
      CreationDate
      Description
      GroupName
      LastModifiedDate
      Precedence
      UserPoolId
      __typename
    }
    lastName
    phone
    salutation
    userID
    userSUB
    userStatus
    username
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListCognitoUsersQueryVariables,
  APITypes.ListCognitoUsersQuery
>;
export const listUsers = /* GraphQL */ `query ListUsers(
  $filter: ModelUserFilterInput
  $id: ID
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listUsers(
    filter: $filter
    id: $id
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      aboutMe
      createdAt
      email
      firstName
      id
      isUserActive
      lastActive
      lastName
      owner
      phone
      salutation
      updatedAt
      userSUB
      username
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<APITypes.ListUsersQueryVariables, APITypes.ListUsersQuery>;
export const updateCognitoUser = /* GraphQL */ `query UpdateCognitoUser(
  $changePassword: Boolean!
  $firstName: String!
  $groups: [String!]!
  $lastName: String!
  $password: String!
  $phone: String!
  $salutation: String!
  $username: String!
) {
  updateCognitoUser(
    changePassword: $changePassword
    firstName: $firstName
    groups: $groups
    lastName: $lastName
    password: $password
    phone: $phone
    salutation: $salutation
    username: $username
  ) {
    createDate
    customUsername
    email
    emailVerified
    enabled
    fax
    firstName
    group
    groups {
      CreationDate
      Description
      GroupName
      LastModifiedDate
      Precedence
      UserPoolId
      __typename
    }
    lastName
    phone
    salutation
    userID
    userSUB
    userStatus
    username
    __typename
  }
}
` as GeneratedQuery<
  APITypes.UpdateCognitoUserQueryVariables,
  APITypes.UpdateCognitoUserQuery
>;
