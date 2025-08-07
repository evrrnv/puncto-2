import type { Schema } from "../data/resource";

export type CognitoUserType = NonNullable<
  Schema["User"]["type"]["cognitoUser"]
>;
export type CognitoUserGroupType = NonNullable<
  Schema["User"]["type"]["cognitoUserGroup"]
>;

export type UpdateAttribute = {
  attributeName: string;
  newValue: string | number | boolean | string[] | number[] | boolean[];
};
