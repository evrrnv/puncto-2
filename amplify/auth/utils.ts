import {
  AdminAddUserToGroupCommand,
  AdminGetUserResponse,
  AdminListGroupsForUserCommand,
  CognitoIdentityProviderClient,
  CreateGroupCommand,
  GetGroupCommand,
  UserType,
} from "@aws-sdk/client-cognito-identity-provider";
import { CognitoUserGroupType, CognitoUserType } from "../types";
import { USER_POOL_ID } from "../utils";

export const cognitoClient = new CognitoIdentityProviderClient({
  region: "eu-central-1",
});

const getCognitoUserGroups = async (user: UserType) => {
  const listGroupsForUserParams = {
    UserPoolId: USER_POOL_ID,
    Username: user.Username,
    Limit: 60,
  };

  const adminListGroupsForUserCommand = new AdminListGroupsForUserCommand(
    listGroupsForUserParams,
  );
  const userGroupsRequest = await cognitoClient.send(
    adminListGroupsForUserCommand,
  );

  const userGroups: CognitoUserGroupType[] = userGroupsRequest.Groups
    ? userGroupsRequest.Groups.map((group) => ({
        GroupName: group.GroupName ?? "",
        Description: group.Description ?? "",
        UserPoolId: group.UserPoolId ?? "",
        CreationDate: group.CreationDate
          ? group.CreationDate.toISOString()
          : "",
        LastModifiedDate: group.LastModifiedDate
          ? group.LastModifiedDate.toISOString()
          : "",
        Precedence: group.Precedence ?? 0,
      }))
    : [];

  return userGroups;
};

const isAdminGetUserResponse = (
  user: UserType | AdminGetUserResponse,
): user is AdminGetUserResponse => {
  return (user as AdminGetUserResponse).UserAttributes !== undefined;
};

export const getCognitoUserFromUser = async (
  user: UserType | AdminGetUserResponse,
): Promise<CognitoUserType> => {
  const userGroups = await getCognitoUserGroups(user);

  const userObject: CognitoUserType = {
    username: user.Username ?? "",
    createDate: user.UserCreateDate ? user.UserCreateDate.toISOString() : "",
    enabled: user.Enabled ?? false,
    userStatus: user.UserStatus ?? "",
    groups: userGroups,
    salutation: "",
    emailVerified: false,
    customUsername: "",
    userSUB: "",
    firstName: "",
    lastName: "",
    phone: "",
    fax: "",
    email: "",
    group: "",
    userID: "",
  };

  const attributes = isAdminGetUserResponse(user)
    ? user.UserAttributes
    : user.Attributes;

  if (attributes) {
    for (const attribute of attributes) {
      switch (attribute.Name) {
        case "sub":
          userObject.userSUB = attribute.Value ?? "";
          break;
        case "gender":
          userObject.salutation = attribute.Value ?? "";
          break;
        case "email_verified":
          userObject.emailVerified = attribute.Value === "true" ? true : false;
          break;
        case "custom:username":
          userObject.customUsername = attribute.Value ?? "";
          break;
        case "given_name":
          userObject.firstName = attribute.Value ?? "";
          break;
        case "family_name":
          userObject.lastName = attribute.Value ?? "";
          break;
        case "phone_number":
          userObject.phone = attribute.Value ?? "";
          break;
        case "custom:userID":
          userObject.userID = attribute.Value ?? "";
          break;
        case "custom:group":
          userObject.group = attribute.Value ?? "";
          break;
        case "email":
          userObject.email = attribute.Value ?? "";
          break;
        default:
          console.log("Attribute name not found: ", attribute.Name);
      }
    }
  }
  return userObject;
};

export const addUserToGroup = async (group: string, email: string) => {
  const groupParams = {
    GroupName: group,
    UserPoolId: USER_POOL_ID,
  };

  const addUserToGroupParams = {
    GroupName: group,
    UserPoolId: USER_POOL_ID,
    Username: email,
  };

  console.log(addUserToGroupParams);
  try {
    const getGroupCommand = new GetGroupCommand(groupParams);
    await cognitoClient.send(getGroupCommand);
  } catch (e) {
    console.log(
      "Could not find group with name: ",
      group,
      " and error is: ",
      e,
    );
    const createGroupCommand = new CreateGroupCommand(groupParams);
    await cognitoClient.send(createGroupCommand);
  }

  try {
    const adminAddUserToGroupCommand = new AdminAddUserToGroupCommand(
      addUserToGroupParams,
    );
    await cognitoClient.send(adminAddUserToGroupCommand);
  } catch (err) {
    console.log("Error on adding user to group: ", err);
  }
};
