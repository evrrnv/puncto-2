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
export const getEmploymentType = /* GraphQL */ `query GetEmploymentType($id: ID!) {
  getEmploymentType(id: $id) {
    createdAt
    employmentTypeIsActive
    employmentTypeLabel
    id
    organisation {
      automaticWorkingTimeApproval
      createdAt
      currency
      description
      headquarterLocationID
      id
      industry
      language
      organisationName
      owner
      showDayCommentField
      timeFormat
      timezone
      updatedAt
      weekConfig
      __typename
    }
    organisationID
    owner
    updatedAt
    workingContracts {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetEmploymentTypeQueryVariables,
  APITypes.GetEmploymentTypeQuery
>;
export const getGenderType = /* GraphQL */ `query GetGenderType($id: ID!) {
  getGenderType(id: $id) {
    createdAt
    genderTypeIsActive
    genderTypeLabel
    id
    organisation {
      automaticWorkingTimeApproval
      createdAt
      currency
      description
      headquarterLocationID
      id
      industry
      language
      organisationName
      owner
      showDayCommentField
      timeFormat
      timezone
      updatedAt
      weekConfig
      __typename
    }
    organisationID
    owner
    updatedAt
    users {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetGenderTypeQueryVariables,
  APITypes.GetGenderTypeQuery
>;
export const getJobTitleType = /* GraphQL */ `query GetJobTitleType($id: ID!) {
  getJobTitleType(id: $id) {
    JobTitleTypeIsActive
    JobTitleTypeLabel
    createdAt
    id
    organisation {
      automaticWorkingTimeApproval
      createdAt
      currency
      description
      headquarterLocationID
      id
      industry
      language
      organisationName
      owner
      showDayCommentField
      timeFormat
      timezone
      updatedAt
      weekConfig
      __typename
    }
    organisationID
    owner
    updatedAt
    workingContracts {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetJobTitleTypeQueryVariables,
  APITypes.GetJobTitleTypeQuery
>;
export const getLocation = /* GraphQL */ `query GetLocation($id: ID!) {
  getLocation(id: $id) {
    address {
      additionalAddressInfo
      city
      country
      houseNumber
      postalCode
      state
      streetName
      __typename
    }
    automaticWorkingTimeApproval
    contactPersonFirstName
    contactPersonLastName
    createdAt
    description
    email
    id
    isHeadquarter {
      automaticWorkingTimeApproval
      createdAt
      currency
      description
      headquarterLocationID
      id
      industry
      language
      organisationName
      owner
      showDayCommentField
      timeFormat
      timezone
      updatedAt
      weekConfig
      __typename
    }
    legalForm
    legalName
    locationActivityTasks {
      nextToken
      __typename
    }
    locationActivityTypes {
      nextToken
      __typename
    }
    locationDayCategories {
      nextToken
      __typename
    }
    locationIsActive
    locationName
    managingDirectorFirstName
    managingDirectorLastName
    organisation {
      automaticWorkingTimeApproval
      createdAt
      currency
      description
      headquarterLocationID
      id
      industry
      language
      organisationName
      owner
      showDayCommentField
      timeFormat
      timezone
      updatedAt
      weekConfig
      __typename
    }
    organisationID
    owner
    phoneNumber
    registrationNumber
    showDayCommentField
    updatedAt
    users {
      nextToken
      __typename
    }
    vatID
    website
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetLocationQueryVariables,
  APITypes.GetLocationQuery
>;
export const getLocationActivityTask = /* GraphQL */ `query GetLocationActivityTask($id: ID!) {
  getLocationActivityTask(id: $id) {
    activityTaskName
    createdAt
    description
    id
    location {
      automaticWorkingTimeApproval
      contactPersonFirstName
      contactPersonLastName
      createdAt
      description
      email
      id
      legalForm
      legalName
      locationIsActive
      locationName
      managingDirectorFirstName
      managingDirectorLastName
      organisationID
      owner
      phoneNumber
      registrationNumber
      showDayCommentField
      updatedAt
      vatID
      website
      __typename
    }
    locationID
    owner
    timesheetDayActivityEntries {
      nextToken
      __typename
    }
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetLocationActivityTaskQueryVariables,
  APITypes.GetLocationActivityTaskQuery
>;
export const getLocationActivityType = /* GraphQL */ `query GetLocationActivityType($id: ID!) {
  getLocationActivityType(id: $id) {
    activityTypeBillable
    activityTypeIsActive
    activityTypeLabel
    createdAt
    id
    location {
      automaticWorkingTimeApproval
      contactPersonFirstName
      contactPersonLastName
      createdAt
      description
      email
      id
      legalForm
      legalName
      locationIsActive
      locationName
      managingDirectorFirstName
      managingDirectorLastName
      organisationID
      owner
      phoneNumber
      registrationNumber
      showDayCommentField
      updatedAt
      vatID
      website
      __typename
    }
    locationID
    owner
    showCommentTextarea
    showTaskSelectField
    updatedAt
    workingTimeModelDayActivityEntries {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetLocationActivityTypeQueryVariables,
  APITypes.GetLocationActivityTypeQuery
>;
export const getLocationDayCategory = /* GraphQL */ `query GetLocationDayCategory($id: ID!) {
  getLocationDayCategory(id: $id) {
    createdAt
    dayCategoryBillable
    dayCategoryIsActive
    dayCategoryLabel
    id
    location {
      automaticWorkingTimeApproval
      contactPersonFirstName
      contactPersonLastName
      createdAt
      description
      email
      id
      legalForm
      legalName
      locationIsActive
      locationName
      managingDirectorFirstName
      managingDirectorLastName
      organisationID
      owner
      phoneNumber
      registrationNumber
      showDayCommentField
      updatedAt
      vatID
      website
      __typename
    }
    locationID
    owner
    timesheetDayEntries {
      nextToken
      __typename
    }
    updatedAt
    workingTimeModelDays {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetLocationDayCategoryQueryVariables,
  APITypes.GetLocationDayCategoryQuery
>;
export const getLocationUser = /* GraphQL */ `query GetLocationUser($id: ID!) {
  getLocationUser(id: $id) {
    createdAt
    id
    location {
      automaticWorkingTimeApproval
      contactPersonFirstName
      contactPersonLastName
      createdAt
      description
      email
      id
      legalForm
      legalName
      locationIsActive
      locationName
      managingDirectorFirstName
      managingDirectorLastName
      organisationID
      owner
      phoneNumber
      registrationNumber
      showDayCommentField
      updatedAt
      vatID
      website
      __typename
    }
    locationID
    owner
    updatedAt
    user {
      birthday
      cognitoID
      createdAt
      emailPrivate
      emailWork
      firstName
      genderTypeID
      id
      isUserActive
      lastActive
      lastName
      organisationID
      owner
      phoneNumber
      timeFormat
      updatedAt
      username
      __typename
    }
    userID
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetLocationUserQueryVariables,
  APITypes.GetLocationUserQuery
>;
export const getOrganisation = /* GraphQL */ `query GetOrganisation($id: ID!) {
  getOrganisation(id: $id) {
    automaticWorkingTimeApproval
    createdAt
    currency
    description
    employmentTypes {
      nextToken
      __typename
    }
    genderTypes {
      nextToken
      __typename
    }
    headquarterLocation {
      automaticWorkingTimeApproval
      contactPersonFirstName
      contactPersonLastName
      createdAt
      description
      email
      id
      legalForm
      legalName
      locationIsActive
      locationName
      managingDirectorFirstName
      managingDirectorLastName
      organisationID
      owner
      phoneNumber
      registrationNumber
      showDayCommentField
      updatedAt
      vatID
      website
      __typename
    }
    headquarterLocationID
    id
    industry
    jobTitleTypes {
      nextToken
      __typename
    }
    language
    locations {
      nextToken
      __typename
    }
    organisationActivityTasks {
      nextToken
      __typename
    }
    organisationActivityTypes {
      nextToken
      __typename
    }
    organisationDayCategories {
      nextToken
      __typename
    }
    organisationName
    owner
    showDayCommentField
    timeFormat
    timezone
    updatedAt
    users {
      nextToken
      __typename
    }
    weekConfig
    workingTimeModels {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetOrganisationQueryVariables,
  APITypes.GetOrganisationQuery
>;
export const getOrganisationActivityTask = /* GraphQL */ `query GetOrganisationActivityTask($id: ID!) {
  getOrganisationActivityTask(id: $id) {
    activityTaskName
    createdAt
    description
    id
    organisation {
      automaticWorkingTimeApproval
      createdAt
      currency
      description
      headquarterLocationID
      id
      industry
      language
      organisationName
      owner
      showDayCommentField
      timeFormat
      timezone
      updatedAt
      weekConfig
      __typename
    }
    organisationID
    owner
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetOrganisationActivityTaskQueryVariables,
  APITypes.GetOrganisationActivityTaskQuery
>;
export const getOrganisationActivityType = /* GraphQL */ `query GetOrganisationActivityType($id: ID!) {
  getOrganisationActivityType(id: $id) {
    activityTypeBillable
    activityTypeIsActive
    activityTypeLabel
    createdAt
    id
    organisation {
      automaticWorkingTimeApproval
      createdAt
      currency
      description
      headquarterLocationID
      id
      industry
      language
      organisationName
      owner
      showDayCommentField
      timeFormat
      timezone
      updatedAt
      weekConfig
      __typename
    }
    organisationID
    owner
    showCommentTextarea
    showTaskSelectField
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetOrganisationActivityTypeQueryVariables,
  APITypes.GetOrganisationActivityTypeQuery
>;
export const getOrganisationDayCategory = /* GraphQL */ `query GetOrganisationDayCategory($id: ID!) {
  getOrganisationDayCategory(id: $id) {
    createdAt
    dayCategoryBillable
    dayCategoryIsActive
    dayCategoryLabel
    id
    organisation {
      automaticWorkingTimeApproval
      createdAt
      currency
      description
      headquarterLocationID
      id
      industry
      language
      organisationName
      owner
      showDayCommentField
      timeFormat
      timezone
      updatedAt
      weekConfig
      __typename
    }
    organisationID
    owner
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetOrganisationDayCategoryQueryVariables,
  APITypes.GetOrganisationDayCategoryQuery
>;
export const getTimesheetDayActivityEntry = /* GraphQL */ `query GetTimesheetDayActivityEntry($id: ID!) {
  getTimesheetDayActivityEntry(id: $id) {
    createdAt
    id
    locationActivityTask {
      activityTaskName
      createdAt
      description
      id
      locationID
      owner
      updatedAt
      __typename
    }
    locationActivityTaskID
    owner
    recordedActivityClockEndTime
    recordedActivityClockStartTime
    recordedDevice
    sameActivityOrder
    timesheetDayEntry {
      createdAt
      dayDate
      dayEntryStatus
      id
      locationDayCategoryID
      owner
      updatedAt
      __typename
    }
    timesheetDayEntryID
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetTimesheetDayActivityEntryQueryVariables,
  APITypes.GetTimesheetDayActivityEntryQuery
>;
export const getTimesheetDayEntry = /* GraphQL */ `query GetTimesheetDayEntry($id: ID!) {
  getTimesheetDayEntry(id: $id) {
    createdAt
    dayDate
    dayEntryStatus
    id
    locationDayCategory {
      createdAt
      dayCategoryBillable
      dayCategoryIsActive
      dayCategoryLabel
      id
      locationID
      owner
      updatedAt
      __typename
    }
    locationDayCategoryID
    owner
    timesheetDayActivityEntries {
      nextToken
      __typename
    }
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetTimesheetDayEntryQueryVariables,
  APITypes.GetTimesheetDayEntryQuery
>;
export const getUser = /* GraphQL */ `query GetUser($id: ID!) {
  getUser(id: $id) {
    address {
      additionalAddressInfo
      city
      country
      houseNumber
      postalCode
      state
      streetName
      __typename
    }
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
    birthday
    cognitoID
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
    emailPrivate
    emailWork
    firstName
    genderType {
      createdAt
      genderTypeIsActive
      genderTypeLabel
      id
      organisationID
      owner
      updatedAt
      __typename
    }
    genderTypeID
    id
    isUserActive
    lastActive
    lastName
    locations {
      nextToken
      __typename
    }
    organisation {
      automaticWorkingTimeApproval
      createdAt
      currency
      description
      headquarterLocationID
      id
      industry
      language
      organisationName
      owner
      showDayCommentField
      timeFormat
      timezone
      updatedAt
      weekConfig
      __typename
    }
    organisationID
    owner
    phoneNumber
    timeFormat
    updatedAt
    userSettings {
      tableSpacing
      tableTheme
      __typename
    }
    username
    workingContracts {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedQuery<APITypes.GetUserQueryVariables, APITypes.GetUserQuery>;
export const getWorkingContract = /* GraphQL */ `query GetWorkingContract($id: ID!) {
  getWorkingContract(id: $id) {
    createdAt
    description
    employmentType {
      createdAt
      employmentTypeIsActive
      employmentTypeLabel
      id
      organisationID
      owner
      updatedAt
      __typename
    }
    employmentTypeID
    hasTrialPeriod
    id
    jobTitleType {
      JobTitleTypeIsActive
      JobTitleTypeLabel
      createdAt
      id
      organisationID
      owner
      updatedAt
      __typename
    }
    jobTitleTypeID
    maxWorkingHoursPerWeek
    maxWorkingHoursPerYear
    owner
    salaryAmount
    salaryCurrency
    salaryPaymentFrequency
    trialPeriodEndDate
    updatedAt
    user {
      birthday
      cognitoID
      createdAt
      emailPrivate
      emailWork
      firstName
      genderTypeID
      id
      isUserActive
      lastActive
      lastName
      organisationID
      owner
      phoneNumber
      timeFormat
      updatedAt
      username
      __typename
    }
    userID
    workingContractEndDate
    workingContractName
    workingContractStartDate
    workingContractStatus
    workingHoursPerPeriod
    workingHoursPeriodType
    workingTimeMode
    workingTimeModel {
      createdAt
      description
      id
      organisationID
      owner
      updatedAt
      workingTimeModelIsActive
      workingTimeModelName
      __typename
    }
    workingTimeModelID
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetWorkingContractQueryVariables,
  APITypes.GetWorkingContractQuery
>;
export const getWorkingTimeModel = /* GraphQL */ `query GetWorkingTimeModel($id: ID!) {
  getWorkingTimeModel(id: $id) {
    createdAt
    description
    id
    organisation {
      automaticWorkingTimeApproval
      createdAt
      currency
      description
      headquarterLocationID
      id
      industry
      language
      organisationName
      owner
      showDayCommentField
      timeFormat
      timezone
      updatedAt
      weekConfig
      __typename
    }
    organisationID
    owner
    updatedAt
    workingContracts {
      nextToken
      __typename
    }
    workingTimeModelDays {
      nextToken
      __typename
    }
    workingTimeModelIsActive
    workingTimeModelName
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetWorkingTimeModelQueryVariables,
  APITypes.GetWorkingTimeModelQuery
>;
export const getWorkingTimeModelDay = /* GraphQL */ `query GetWorkingTimeModelDay($id: ID!) {
  getWorkingTimeModelDay(id: $id) {
    createdAt
    id
    locationDayCategory {
      createdAt
      dayCategoryBillable
      dayCategoryIsActive
      dayCategoryLabel
      id
      locationID
      owner
      updatedAt
      __typename
    }
    locationDayCategoryID
    owner
    updatedAt
    weekday
    workingTimeModel {
      createdAt
      description
      id
      organisationID
      owner
      updatedAt
      workingTimeModelIsActive
      workingTimeModelName
      __typename
    }
    workingTimeModelDayActivityEntries {
      nextToken
      __typename
    }
    workingTimeModelID
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetWorkingTimeModelDayQueryVariables,
  APITypes.GetWorkingTimeModelDayQuery
>;
export const getWorkingTimeModelDayActivityEntry = /* GraphQL */ `query GetWorkingTimeModelDayActivityEntry($id: ID!) {
  getWorkingTimeModelDayActivityEntry(id: $id) {
    createdAt
    id
    locationActivityType {
      activityTypeBillable
      activityTypeIsActive
      activityTypeLabel
      createdAt
      id
      locationID
      owner
      showCommentTextarea
      showTaskSelectField
      updatedAt
      __typename
    }
    locationActivityTypeID
    owner
    requestedActivityClockEndTime
    requestedActivityClockStartTime
    requestedActivityDuration
    updatedAt
    workingTimeModelDay {
      createdAt
      id
      locationDayCategoryID
      owner
      updatedAt
      weekday
      workingTimeModelID
      __typename
    }
    workingTimeModelDayID
    workingTimeModelType
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetWorkingTimeModelDayActivityEntryQueryVariables,
  APITypes.GetWorkingTimeModelDayActivityEntryQuery
>;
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
export const listEmploymentTypes = /* GraphQL */ `query ListEmploymentTypes(
  $filter: ModelEmploymentTypeFilterInput
  $limit: Int
  $nextToken: String
) {
  listEmploymentTypes(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      createdAt
      employmentTypeIsActive
      employmentTypeLabel
      id
      organisationID
      owner
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListEmploymentTypesQueryVariables,
  APITypes.ListEmploymentTypesQuery
>;
export const listGenderTypes = /* GraphQL */ `query ListGenderTypes(
  $filter: ModelGenderTypeFilterInput
  $limit: Int
  $nextToken: String
) {
  listGenderTypes(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      createdAt
      genderTypeIsActive
      genderTypeLabel
      id
      organisationID
      owner
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListGenderTypesQueryVariables,
  APITypes.ListGenderTypesQuery
>;
export const listJobTitleTypes = /* GraphQL */ `query ListJobTitleTypes(
  $filter: ModelJobTitleTypeFilterInput
  $limit: Int
  $nextToken: String
) {
  listJobTitleTypes(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      JobTitleTypeIsActive
      JobTitleTypeLabel
      createdAt
      id
      organisationID
      owner
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListJobTitleTypesQueryVariables,
  APITypes.ListJobTitleTypesQuery
>;
export const listLocationActivityTasks = /* GraphQL */ `query ListLocationActivityTasks(
  $filter: ModelLocationActivityTaskFilterInput
  $limit: Int
  $nextToken: String
) {
  listLocationActivityTasks(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      activityTaskName
      createdAt
      description
      id
      locationID
      owner
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListLocationActivityTasksQueryVariables,
  APITypes.ListLocationActivityTasksQuery
>;
export const listLocationActivityTypes = /* GraphQL */ `query ListLocationActivityTypes(
  $filter: ModelLocationActivityTypeFilterInput
  $limit: Int
  $nextToken: String
) {
  listLocationActivityTypes(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      activityTypeBillable
      activityTypeIsActive
      activityTypeLabel
      createdAt
      id
      locationID
      owner
      showCommentTextarea
      showTaskSelectField
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListLocationActivityTypesQueryVariables,
  APITypes.ListLocationActivityTypesQuery
>;
export const listLocationDayCategories = /* GraphQL */ `query ListLocationDayCategories(
  $filter: ModelLocationDayCategoryFilterInput
  $limit: Int
  $nextToken: String
) {
  listLocationDayCategories(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      createdAt
      dayCategoryBillable
      dayCategoryIsActive
      dayCategoryLabel
      id
      locationID
      owner
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListLocationDayCategoriesQueryVariables,
  APITypes.ListLocationDayCategoriesQuery
>;
export const listLocationUsers = /* GraphQL */ `query ListLocationUsers(
  $filter: ModelLocationUserFilterInput
  $limit: Int
  $nextToken: String
) {
  listLocationUsers(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      createdAt
      id
      locationID
      owner
      updatedAt
      userID
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListLocationUsersQueryVariables,
  APITypes.ListLocationUsersQuery
>;
export const listLocations = /* GraphQL */ `query ListLocations(
  $filter: ModelLocationFilterInput
  $limit: Int
  $nextToken: String
) {
  listLocations(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      automaticWorkingTimeApproval
      contactPersonFirstName
      contactPersonLastName
      createdAt
      description
      email
      id
      legalForm
      legalName
      locationIsActive
      locationName
      managingDirectorFirstName
      managingDirectorLastName
      organisationID
      owner
      phoneNumber
      registrationNumber
      showDayCommentField
      updatedAt
      vatID
      website
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListLocationsQueryVariables,
  APITypes.ListLocationsQuery
>;
export const listOrganisationActivityTasks = /* GraphQL */ `query ListOrganisationActivityTasks(
  $filter: ModelOrganisationActivityTaskFilterInput
  $limit: Int
  $nextToken: String
) {
  listOrganisationActivityTasks(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      activityTaskName
      createdAt
      description
      id
      organisationID
      owner
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListOrganisationActivityTasksQueryVariables,
  APITypes.ListOrganisationActivityTasksQuery
>;
export const listOrganisationActivityTypes = /* GraphQL */ `query ListOrganisationActivityTypes(
  $filter: ModelOrganisationActivityTypeFilterInput
  $limit: Int
  $nextToken: String
) {
  listOrganisationActivityTypes(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      activityTypeBillable
      activityTypeIsActive
      activityTypeLabel
      createdAt
      id
      organisationID
      owner
      showCommentTextarea
      showTaskSelectField
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListOrganisationActivityTypesQueryVariables,
  APITypes.ListOrganisationActivityTypesQuery
>;
export const listOrganisationDayCategories = /* GraphQL */ `query ListOrganisationDayCategories(
  $filter: ModelOrganisationDayCategoryFilterInput
  $limit: Int
  $nextToken: String
) {
  listOrganisationDayCategories(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      createdAt
      dayCategoryBillable
      dayCategoryIsActive
      dayCategoryLabel
      id
      organisationID
      owner
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListOrganisationDayCategoriesQueryVariables,
  APITypes.ListOrganisationDayCategoriesQuery
>;
export const listOrganisations = /* GraphQL */ `query ListOrganisations(
  $filter: ModelOrganisationFilterInput
  $limit: Int
  $nextToken: String
) {
  listOrganisations(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      automaticWorkingTimeApproval
      createdAt
      currency
      description
      headquarterLocationID
      id
      industry
      language
      organisationName
      owner
      showDayCommentField
      timeFormat
      timezone
      updatedAt
      weekConfig
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListOrganisationsQueryVariables,
  APITypes.ListOrganisationsQuery
>;
export const listTimesheetDayActivityEntries = /* GraphQL */ `query ListTimesheetDayActivityEntries(
  $filter: ModelTimesheetDayActivityEntryFilterInput
  $limit: Int
  $nextToken: String
) {
  listTimesheetDayActivityEntries(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      createdAt
      id
      locationActivityTaskID
      owner
      recordedActivityClockEndTime
      recordedActivityClockStartTime
      recordedDevice
      sameActivityOrder
      timesheetDayEntryID
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListTimesheetDayActivityEntriesQueryVariables,
  APITypes.ListTimesheetDayActivityEntriesQuery
>;
export const listTimesheetDayEntries = /* GraphQL */ `query ListTimesheetDayEntries(
  $filter: ModelTimesheetDayEntryFilterInput
  $limit: Int
  $nextToken: String
) {
  listTimesheetDayEntries(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      createdAt
      dayDate
      dayEntryStatus
      id
      locationDayCategoryID
      owner
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListTimesheetDayEntriesQueryVariables,
  APITypes.ListTimesheetDayEntriesQuery
>;
export const listUsers = /* GraphQL */ `query ListUsers(
  $filter: ModelUserFilterInput
  $limit: Int
  $nextToken: String
) {
  listUsers(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      birthday
      cognitoID
      createdAt
      emailPrivate
      emailWork
      firstName
      genderTypeID
      id
      isUserActive
      lastActive
      lastName
      organisationID
      owner
      phoneNumber
      timeFormat
      updatedAt
      username
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<APITypes.ListUsersQueryVariables, APITypes.ListUsersQuery>;
export const listWorkingContracts = /* GraphQL */ `query ListWorkingContracts(
  $filter: ModelWorkingContractFilterInput
  $limit: Int
  $nextToken: String
) {
  listWorkingContracts(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      createdAt
      description
      employmentTypeID
      hasTrialPeriod
      id
      jobTitleTypeID
      maxWorkingHoursPerWeek
      maxWorkingHoursPerYear
      owner
      salaryAmount
      salaryCurrency
      salaryPaymentFrequency
      trialPeriodEndDate
      updatedAt
      userID
      workingContractEndDate
      workingContractName
      workingContractStartDate
      workingContractStatus
      workingHoursPerPeriod
      workingHoursPeriodType
      workingTimeMode
      workingTimeModelID
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListWorkingContractsQueryVariables,
  APITypes.ListWorkingContractsQuery
>;
export const listWorkingTimeModelDayActivityEntries = /* GraphQL */ `query ListWorkingTimeModelDayActivityEntries(
  $filter: ModelWorkingTimeModelDayActivityEntryFilterInput
  $limit: Int
  $nextToken: String
) {
  listWorkingTimeModelDayActivityEntries(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      createdAt
      id
      locationActivityTypeID
      owner
      requestedActivityClockEndTime
      requestedActivityClockStartTime
      requestedActivityDuration
      updatedAt
      workingTimeModelDayID
      workingTimeModelType
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListWorkingTimeModelDayActivityEntriesQueryVariables,
  APITypes.ListWorkingTimeModelDayActivityEntriesQuery
>;
export const listWorkingTimeModelDays = /* GraphQL */ `query ListWorkingTimeModelDays(
  $filter: ModelWorkingTimeModelDayFilterInput
  $limit: Int
  $nextToken: String
) {
  listWorkingTimeModelDays(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      createdAt
      id
      locationDayCategoryID
      owner
      updatedAt
      weekday
      workingTimeModelID
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListWorkingTimeModelDaysQueryVariables,
  APITypes.ListWorkingTimeModelDaysQuery
>;
export const listWorkingTimeModels = /* GraphQL */ `query ListWorkingTimeModels(
  $filter: ModelWorkingTimeModelFilterInput
  $limit: Int
  $nextToken: String
) {
  listWorkingTimeModels(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      createdAt
      description
      id
      organisationID
      owner
      updatedAt
      workingTimeModelIsActive
      workingTimeModelName
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListWorkingTimeModelsQueryVariables,
  APITypes.ListWorkingTimeModelsQuery
>;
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
