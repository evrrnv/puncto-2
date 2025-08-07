/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "./API";
type GeneratedMutation<InputType, OutputType> = string & {
  __generatedMutationInput: InputType;
  __generatedMutationOutput: OutputType;
};

export const createEmploymentType = /* GraphQL */ `mutation CreateEmploymentType(
  $condition: ModelEmploymentTypeConditionInput
  $input: CreateEmploymentTypeInput!
) {
  createEmploymentType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateEmploymentTypeMutationVariables,
  APITypes.CreateEmploymentTypeMutation
>;
export const createGenderType = /* GraphQL */ `mutation CreateGenderType(
  $condition: ModelGenderTypeConditionInput
  $input: CreateGenderTypeInput!
) {
  createGenderType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateGenderTypeMutationVariables,
  APITypes.CreateGenderTypeMutation
>;
export const createJobTitleType = /* GraphQL */ `mutation CreateJobTitleType(
  $condition: ModelJobTitleTypeConditionInput
  $input: CreateJobTitleTypeInput!
) {
  createJobTitleType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateJobTitleTypeMutationVariables,
  APITypes.CreateJobTitleTypeMutation
>;
export const createLocation = /* GraphQL */ `mutation CreateLocation(
  $condition: ModelLocationConditionInput
  $input: CreateLocationInput!
) {
  createLocation(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateLocationMutationVariables,
  APITypes.CreateLocationMutation
>;
export const createLocationActivityTask = /* GraphQL */ `mutation CreateLocationActivityTask(
  $condition: ModelLocationActivityTaskConditionInput
  $input: CreateLocationActivityTaskInput!
) {
  createLocationActivityTask(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateLocationActivityTaskMutationVariables,
  APITypes.CreateLocationActivityTaskMutation
>;
export const createLocationActivityType = /* GraphQL */ `mutation CreateLocationActivityType(
  $condition: ModelLocationActivityTypeConditionInput
  $input: CreateLocationActivityTypeInput!
) {
  createLocationActivityType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateLocationActivityTypeMutationVariables,
  APITypes.CreateLocationActivityTypeMutation
>;
export const createLocationDayCategory = /* GraphQL */ `mutation CreateLocationDayCategory(
  $condition: ModelLocationDayCategoryConditionInput
  $input: CreateLocationDayCategoryInput!
) {
  createLocationDayCategory(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateLocationDayCategoryMutationVariables,
  APITypes.CreateLocationDayCategoryMutation
>;
export const createLocationUser = /* GraphQL */ `mutation CreateLocationUser(
  $condition: ModelLocationUserConditionInput
  $input: CreateLocationUserInput!
) {
  createLocationUser(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateLocationUserMutationVariables,
  APITypes.CreateLocationUserMutation
>;
export const createOrganisation = /* GraphQL */ `mutation CreateOrganisation(
  $condition: ModelOrganisationConditionInput
  $input: CreateOrganisationInput!
) {
  createOrganisation(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateOrganisationMutationVariables,
  APITypes.CreateOrganisationMutation
>;
export const createOrganisationActivityTask = /* GraphQL */ `mutation CreateOrganisationActivityTask(
  $condition: ModelOrganisationActivityTaskConditionInput
  $input: CreateOrganisationActivityTaskInput!
) {
  createOrganisationActivityTask(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateOrganisationActivityTaskMutationVariables,
  APITypes.CreateOrganisationActivityTaskMutation
>;
export const createOrganisationActivityType = /* GraphQL */ `mutation CreateOrganisationActivityType(
  $condition: ModelOrganisationActivityTypeConditionInput
  $input: CreateOrganisationActivityTypeInput!
) {
  createOrganisationActivityType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateOrganisationActivityTypeMutationVariables,
  APITypes.CreateOrganisationActivityTypeMutation
>;
export const createOrganisationDayCategory = /* GraphQL */ `mutation CreateOrganisationDayCategory(
  $condition: ModelOrganisationDayCategoryConditionInput
  $input: CreateOrganisationDayCategoryInput!
) {
  createOrganisationDayCategory(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateOrganisationDayCategoryMutationVariables,
  APITypes.CreateOrganisationDayCategoryMutation
>;
export const createTimesheetDayActivityEntry = /* GraphQL */ `mutation CreateTimesheetDayActivityEntry(
  $condition: ModelTimesheetDayActivityEntryConditionInput
  $input: CreateTimesheetDayActivityEntryInput!
) {
  createTimesheetDayActivityEntry(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateTimesheetDayActivityEntryMutationVariables,
  APITypes.CreateTimesheetDayActivityEntryMutation
>;
export const createTimesheetDayEntry = /* GraphQL */ `mutation CreateTimesheetDayEntry(
  $condition: ModelTimesheetDayEntryConditionInput
  $input: CreateTimesheetDayEntryInput!
) {
  createTimesheetDayEntry(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateTimesheetDayEntryMutationVariables,
  APITypes.CreateTimesheetDayEntryMutation
>;
export const createUser = /* GraphQL */ `mutation CreateUser(
  $condition: ModelUserConditionInput
  $input: CreateUserInput!
) {
  createUser(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateUserMutationVariables,
  APITypes.CreateUserMutation
>;
export const createWorkingContract = /* GraphQL */ `mutation CreateWorkingContract(
  $condition: ModelWorkingContractConditionInput
  $input: CreateWorkingContractInput!
) {
  createWorkingContract(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateWorkingContractMutationVariables,
  APITypes.CreateWorkingContractMutation
>;
export const createWorkingTimeModel = /* GraphQL */ `mutation CreateWorkingTimeModel(
  $condition: ModelWorkingTimeModelConditionInput
  $input: CreateWorkingTimeModelInput!
) {
  createWorkingTimeModel(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateWorkingTimeModelMutationVariables,
  APITypes.CreateWorkingTimeModelMutation
>;
export const createWorkingTimeModelDay = /* GraphQL */ `mutation CreateWorkingTimeModelDay(
  $condition: ModelWorkingTimeModelDayConditionInput
  $input: CreateWorkingTimeModelDayInput!
) {
  createWorkingTimeModelDay(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateWorkingTimeModelDayMutationVariables,
  APITypes.CreateWorkingTimeModelDayMutation
>;
export const createWorkingTimeModelDayActivityEntry = /* GraphQL */ `mutation CreateWorkingTimeModelDayActivityEntry(
  $condition: ModelWorkingTimeModelDayActivityEntryConditionInput
  $input: CreateWorkingTimeModelDayActivityEntryInput!
) {
  createWorkingTimeModelDayActivityEntry(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateWorkingTimeModelDayActivityEntryMutationVariables,
  APITypes.CreateWorkingTimeModelDayActivityEntryMutation
>;
export const deleteEmploymentType = /* GraphQL */ `mutation DeleteEmploymentType(
  $condition: ModelEmploymentTypeConditionInput
  $input: DeleteEmploymentTypeInput!
) {
  deleteEmploymentType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteEmploymentTypeMutationVariables,
  APITypes.DeleteEmploymentTypeMutation
>;
export const deleteGenderType = /* GraphQL */ `mutation DeleteGenderType(
  $condition: ModelGenderTypeConditionInput
  $input: DeleteGenderTypeInput!
) {
  deleteGenderType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteGenderTypeMutationVariables,
  APITypes.DeleteGenderTypeMutation
>;
export const deleteJobTitleType = /* GraphQL */ `mutation DeleteJobTitleType(
  $condition: ModelJobTitleTypeConditionInput
  $input: DeleteJobTitleTypeInput!
) {
  deleteJobTitleType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteJobTitleTypeMutationVariables,
  APITypes.DeleteJobTitleTypeMutation
>;
export const deleteLocation = /* GraphQL */ `mutation DeleteLocation(
  $condition: ModelLocationConditionInput
  $input: DeleteLocationInput!
) {
  deleteLocation(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteLocationMutationVariables,
  APITypes.DeleteLocationMutation
>;
export const deleteLocationActivityTask = /* GraphQL */ `mutation DeleteLocationActivityTask(
  $condition: ModelLocationActivityTaskConditionInput
  $input: DeleteLocationActivityTaskInput!
) {
  deleteLocationActivityTask(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteLocationActivityTaskMutationVariables,
  APITypes.DeleteLocationActivityTaskMutation
>;
export const deleteLocationActivityType = /* GraphQL */ `mutation DeleteLocationActivityType(
  $condition: ModelLocationActivityTypeConditionInput
  $input: DeleteLocationActivityTypeInput!
) {
  deleteLocationActivityType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteLocationActivityTypeMutationVariables,
  APITypes.DeleteLocationActivityTypeMutation
>;
export const deleteLocationDayCategory = /* GraphQL */ `mutation DeleteLocationDayCategory(
  $condition: ModelLocationDayCategoryConditionInput
  $input: DeleteLocationDayCategoryInput!
) {
  deleteLocationDayCategory(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteLocationDayCategoryMutationVariables,
  APITypes.DeleteLocationDayCategoryMutation
>;
export const deleteLocationUser = /* GraphQL */ `mutation DeleteLocationUser(
  $condition: ModelLocationUserConditionInput
  $input: DeleteLocationUserInput!
) {
  deleteLocationUser(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteLocationUserMutationVariables,
  APITypes.DeleteLocationUserMutation
>;
export const deleteOrganisation = /* GraphQL */ `mutation DeleteOrganisation(
  $condition: ModelOrganisationConditionInput
  $input: DeleteOrganisationInput!
) {
  deleteOrganisation(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteOrganisationMutationVariables,
  APITypes.DeleteOrganisationMutation
>;
export const deleteOrganisationActivityTask = /* GraphQL */ `mutation DeleteOrganisationActivityTask(
  $condition: ModelOrganisationActivityTaskConditionInput
  $input: DeleteOrganisationActivityTaskInput!
) {
  deleteOrganisationActivityTask(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteOrganisationActivityTaskMutationVariables,
  APITypes.DeleteOrganisationActivityTaskMutation
>;
export const deleteOrganisationActivityType = /* GraphQL */ `mutation DeleteOrganisationActivityType(
  $condition: ModelOrganisationActivityTypeConditionInput
  $input: DeleteOrganisationActivityTypeInput!
) {
  deleteOrganisationActivityType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteOrganisationActivityTypeMutationVariables,
  APITypes.DeleteOrganisationActivityTypeMutation
>;
export const deleteOrganisationDayCategory = /* GraphQL */ `mutation DeleteOrganisationDayCategory(
  $condition: ModelOrganisationDayCategoryConditionInput
  $input: DeleteOrganisationDayCategoryInput!
) {
  deleteOrganisationDayCategory(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteOrganisationDayCategoryMutationVariables,
  APITypes.DeleteOrganisationDayCategoryMutation
>;
export const deleteTimesheetDayActivityEntry = /* GraphQL */ `mutation DeleteTimesheetDayActivityEntry(
  $condition: ModelTimesheetDayActivityEntryConditionInput
  $input: DeleteTimesheetDayActivityEntryInput!
) {
  deleteTimesheetDayActivityEntry(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteTimesheetDayActivityEntryMutationVariables,
  APITypes.DeleteTimesheetDayActivityEntryMutation
>;
export const deleteTimesheetDayEntry = /* GraphQL */ `mutation DeleteTimesheetDayEntry(
  $condition: ModelTimesheetDayEntryConditionInput
  $input: DeleteTimesheetDayEntryInput!
) {
  deleteTimesheetDayEntry(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteTimesheetDayEntryMutationVariables,
  APITypes.DeleteTimesheetDayEntryMutation
>;
export const deleteUser = /* GraphQL */ `mutation DeleteUser(
  $condition: ModelUserConditionInput
  $input: DeleteUserInput!
) {
  deleteUser(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteUserMutationVariables,
  APITypes.DeleteUserMutation
>;
export const deleteWorkingContract = /* GraphQL */ `mutation DeleteWorkingContract(
  $condition: ModelWorkingContractConditionInput
  $input: DeleteWorkingContractInput!
) {
  deleteWorkingContract(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteWorkingContractMutationVariables,
  APITypes.DeleteWorkingContractMutation
>;
export const deleteWorkingTimeModel = /* GraphQL */ `mutation DeleteWorkingTimeModel(
  $condition: ModelWorkingTimeModelConditionInput
  $input: DeleteWorkingTimeModelInput!
) {
  deleteWorkingTimeModel(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteWorkingTimeModelMutationVariables,
  APITypes.DeleteWorkingTimeModelMutation
>;
export const deleteWorkingTimeModelDay = /* GraphQL */ `mutation DeleteWorkingTimeModelDay(
  $condition: ModelWorkingTimeModelDayConditionInput
  $input: DeleteWorkingTimeModelDayInput!
) {
  deleteWorkingTimeModelDay(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteWorkingTimeModelDayMutationVariables,
  APITypes.DeleteWorkingTimeModelDayMutation
>;
export const deleteWorkingTimeModelDayActivityEntry = /* GraphQL */ `mutation DeleteWorkingTimeModelDayActivityEntry(
  $condition: ModelWorkingTimeModelDayActivityEntryConditionInput
  $input: DeleteWorkingTimeModelDayActivityEntryInput!
) {
  deleteWorkingTimeModelDayActivityEntry(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteWorkingTimeModelDayActivityEntryMutationVariables,
  APITypes.DeleteWorkingTimeModelDayActivityEntryMutation
>;
export const updateEmploymentType = /* GraphQL */ `mutation UpdateEmploymentType(
  $condition: ModelEmploymentTypeConditionInput
  $input: UpdateEmploymentTypeInput!
) {
  updateEmploymentType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateEmploymentTypeMutationVariables,
  APITypes.UpdateEmploymentTypeMutation
>;
export const updateGenderType = /* GraphQL */ `mutation UpdateGenderType(
  $condition: ModelGenderTypeConditionInput
  $input: UpdateGenderTypeInput!
) {
  updateGenderType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateGenderTypeMutationVariables,
  APITypes.UpdateGenderTypeMutation
>;
export const updateJobTitleType = /* GraphQL */ `mutation UpdateJobTitleType(
  $condition: ModelJobTitleTypeConditionInput
  $input: UpdateJobTitleTypeInput!
) {
  updateJobTitleType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateJobTitleTypeMutationVariables,
  APITypes.UpdateJobTitleTypeMutation
>;
export const updateLocation = /* GraphQL */ `mutation UpdateLocation(
  $condition: ModelLocationConditionInput
  $input: UpdateLocationInput!
) {
  updateLocation(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateLocationMutationVariables,
  APITypes.UpdateLocationMutation
>;
export const updateLocationActivityTask = /* GraphQL */ `mutation UpdateLocationActivityTask(
  $condition: ModelLocationActivityTaskConditionInput
  $input: UpdateLocationActivityTaskInput!
) {
  updateLocationActivityTask(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateLocationActivityTaskMutationVariables,
  APITypes.UpdateLocationActivityTaskMutation
>;
export const updateLocationActivityType = /* GraphQL */ `mutation UpdateLocationActivityType(
  $condition: ModelLocationActivityTypeConditionInput
  $input: UpdateLocationActivityTypeInput!
) {
  updateLocationActivityType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateLocationActivityTypeMutationVariables,
  APITypes.UpdateLocationActivityTypeMutation
>;
export const updateLocationDayCategory = /* GraphQL */ `mutation UpdateLocationDayCategory(
  $condition: ModelLocationDayCategoryConditionInput
  $input: UpdateLocationDayCategoryInput!
) {
  updateLocationDayCategory(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateLocationDayCategoryMutationVariables,
  APITypes.UpdateLocationDayCategoryMutation
>;
export const updateLocationUser = /* GraphQL */ `mutation UpdateLocationUser(
  $condition: ModelLocationUserConditionInput
  $input: UpdateLocationUserInput!
) {
  updateLocationUser(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateLocationUserMutationVariables,
  APITypes.UpdateLocationUserMutation
>;
export const updateOrganisation = /* GraphQL */ `mutation UpdateOrganisation(
  $condition: ModelOrganisationConditionInput
  $input: UpdateOrganisationInput!
) {
  updateOrganisation(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateOrganisationMutationVariables,
  APITypes.UpdateOrganisationMutation
>;
export const updateOrganisationActivityTask = /* GraphQL */ `mutation UpdateOrganisationActivityTask(
  $condition: ModelOrganisationActivityTaskConditionInput
  $input: UpdateOrganisationActivityTaskInput!
) {
  updateOrganisationActivityTask(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateOrganisationActivityTaskMutationVariables,
  APITypes.UpdateOrganisationActivityTaskMutation
>;
export const updateOrganisationActivityType = /* GraphQL */ `mutation UpdateOrganisationActivityType(
  $condition: ModelOrganisationActivityTypeConditionInput
  $input: UpdateOrganisationActivityTypeInput!
) {
  updateOrganisationActivityType(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateOrganisationActivityTypeMutationVariables,
  APITypes.UpdateOrganisationActivityTypeMutation
>;
export const updateOrganisationDayCategory = /* GraphQL */ `mutation UpdateOrganisationDayCategory(
  $condition: ModelOrganisationDayCategoryConditionInput
  $input: UpdateOrganisationDayCategoryInput!
) {
  updateOrganisationDayCategory(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateOrganisationDayCategoryMutationVariables,
  APITypes.UpdateOrganisationDayCategoryMutation
>;
export const updateTimesheetDayActivityEntry = /* GraphQL */ `mutation UpdateTimesheetDayActivityEntry(
  $condition: ModelTimesheetDayActivityEntryConditionInput
  $input: UpdateTimesheetDayActivityEntryInput!
) {
  updateTimesheetDayActivityEntry(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateTimesheetDayActivityEntryMutationVariables,
  APITypes.UpdateTimesheetDayActivityEntryMutation
>;
export const updateTimesheetDayEntry = /* GraphQL */ `mutation UpdateTimesheetDayEntry(
  $condition: ModelTimesheetDayEntryConditionInput
  $input: UpdateTimesheetDayEntryInput!
) {
  updateTimesheetDayEntry(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateTimesheetDayEntryMutationVariables,
  APITypes.UpdateTimesheetDayEntryMutation
>;
export const updateUser = /* GraphQL */ `mutation UpdateUser(
  $condition: ModelUserConditionInput
  $input: UpdateUserInput!
) {
  updateUser(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateUserMutationVariables,
  APITypes.UpdateUserMutation
>;
export const updateWorkingContract = /* GraphQL */ `mutation UpdateWorkingContract(
  $condition: ModelWorkingContractConditionInput
  $input: UpdateWorkingContractInput!
) {
  updateWorkingContract(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateWorkingContractMutationVariables,
  APITypes.UpdateWorkingContractMutation
>;
export const updateWorkingTimeModel = /* GraphQL */ `mutation UpdateWorkingTimeModel(
  $condition: ModelWorkingTimeModelConditionInput
  $input: UpdateWorkingTimeModelInput!
) {
  updateWorkingTimeModel(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateWorkingTimeModelMutationVariables,
  APITypes.UpdateWorkingTimeModelMutation
>;
export const updateWorkingTimeModelDay = /* GraphQL */ `mutation UpdateWorkingTimeModelDay(
  $condition: ModelWorkingTimeModelDayConditionInput
  $input: UpdateWorkingTimeModelDayInput!
) {
  updateWorkingTimeModelDay(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateWorkingTimeModelDayMutationVariables,
  APITypes.UpdateWorkingTimeModelDayMutation
>;
export const updateWorkingTimeModelDayActivityEntry = /* GraphQL */ `mutation UpdateWorkingTimeModelDayActivityEntry(
  $condition: ModelWorkingTimeModelDayActivityEntryConditionInput
  $input: UpdateWorkingTimeModelDayActivityEntryInput!
) {
  updateWorkingTimeModelDayActivityEntry(condition: $condition, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateWorkingTimeModelDayActivityEntryMutationVariables,
  APITypes.UpdateWorkingTimeModelDayActivityEntryMutation
>;
