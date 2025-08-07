/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "./API";
type GeneratedMutation<InputType, OutputType> = string & {
  __generatedMutationInput: InputType;
  __generatedMutationOutput: OutputType;
};

export const createUser = /* GraphQL */ `mutation CreateUser(
  $condition: ModelUserConditionInput
  $input: CreateUserInput!
) {
  createUser(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateUserMutationVariables,
  APITypes.CreateUserMutation
>;
export const deleteUser = /* GraphQL */ `mutation DeleteUser(
  $condition: ModelUserConditionInput
  $input: DeleteUserInput!
) {
  deleteUser(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteUserMutationVariables,
  APITypes.DeleteUserMutation
>;
export const updateUser = /* GraphQL */ `mutation UpdateUser(
  $condition: ModelUserConditionInput
  $input: UpdateUserInput!
) {
  updateUser(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateUserMutationVariables,
  APITypes.UpdateUserMutation
>;
