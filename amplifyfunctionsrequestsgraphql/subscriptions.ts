/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "./API";
type GeneratedSubscription<InputType, OutputType> = string & {
  __generatedSubscriptionInput: InputType;
  __generatedSubscriptionOutput: OutputType;
};

export const onCreateEmploymentType = /* GraphQL */ `subscription OnCreateEmploymentType(
  $filter: ModelSubscriptionEmploymentTypeFilterInput
  $owner: String
) {
  onCreateEmploymentType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateEmploymentTypeSubscriptionVariables,
  APITypes.OnCreateEmploymentTypeSubscription
>;
export const onCreateGenderType = /* GraphQL */ `subscription OnCreateGenderType(
  $filter: ModelSubscriptionGenderTypeFilterInput
  $owner: String
) {
  onCreateGenderType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateGenderTypeSubscriptionVariables,
  APITypes.OnCreateGenderTypeSubscription
>;
export const onCreateJobTitleType = /* GraphQL */ `subscription OnCreateJobTitleType(
  $filter: ModelSubscriptionJobTitleTypeFilterInput
  $owner: String
) {
  onCreateJobTitleType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateJobTitleTypeSubscriptionVariables,
  APITypes.OnCreateJobTitleTypeSubscription
>;
export const onCreateLocation = /* GraphQL */ `subscription OnCreateLocation(
  $filter: ModelSubscriptionLocationFilterInput
  $owner: String
) {
  onCreateLocation(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateLocationSubscriptionVariables,
  APITypes.OnCreateLocationSubscription
>;
export const onCreateLocationActivityTask = /* GraphQL */ `subscription OnCreateLocationActivityTask(
  $filter: ModelSubscriptionLocationActivityTaskFilterInput
  $owner: String
) {
  onCreateLocationActivityTask(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateLocationActivityTaskSubscriptionVariables,
  APITypes.OnCreateLocationActivityTaskSubscription
>;
export const onCreateLocationActivityType = /* GraphQL */ `subscription OnCreateLocationActivityType(
  $filter: ModelSubscriptionLocationActivityTypeFilterInput
  $owner: String
) {
  onCreateLocationActivityType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateLocationActivityTypeSubscriptionVariables,
  APITypes.OnCreateLocationActivityTypeSubscription
>;
export const onCreateLocationDayCategory = /* GraphQL */ `subscription OnCreateLocationDayCategory(
  $filter: ModelSubscriptionLocationDayCategoryFilterInput
  $owner: String
) {
  onCreateLocationDayCategory(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateLocationDayCategorySubscriptionVariables,
  APITypes.OnCreateLocationDayCategorySubscription
>;
export const onCreateLocationUser = /* GraphQL */ `subscription OnCreateLocationUser(
  $filter: ModelSubscriptionLocationUserFilterInput
  $owner: String
) {
  onCreateLocationUser(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateLocationUserSubscriptionVariables,
  APITypes.OnCreateLocationUserSubscription
>;
export const onCreateOrganisation = /* GraphQL */ `subscription OnCreateOrganisation(
  $filter: ModelSubscriptionOrganisationFilterInput
  $owner: String
) {
  onCreateOrganisation(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateOrganisationSubscriptionVariables,
  APITypes.OnCreateOrganisationSubscription
>;
export const onCreateOrganisationActivityTask = /* GraphQL */ `subscription OnCreateOrganisationActivityTask(
  $filter: ModelSubscriptionOrganisationActivityTaskFilterInput
  $owner: String
) {
  onCreateOrganisationActivityTask(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateOrganisationActivityTaskSubscriptionVariables,
  APITypes.OnCreateOrganisationActivityTaskSubscription
>;
export const onCreateOrganisationActivityType = /* GraphQL */ `subscription OnCreateOrganisationActivityType(
  $filter: ModelSubscriptionOrganisationActivityTypeFilterInput
  $owner: String
) {
  onCreateOrganisationActivityType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateOrganisationActivityTypeSubscriptionVariables,
  APITypes.OnCreateOrganisationActivityTypeSubscription
>;
export const onCreateOrganisationDayCategory = /* GraphQL */ `subscription OnCreateOrganisationDayCategory(
  $filter: ModelSubscriptionOrganisationDayCategoryFilterInput
  $owner: String
) {
  onCreateOrganisationDayCategory(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateOrganisationDayCategorySubscriptionVariables,
  APITypes.OnCreateOrganisationDayCategorySubscription
>;
export const onCreateTimesheetDayActivityEntry = /* GraphQL */ `subscription OnCreateTimesheetDayActivityEntry(
  $filter: ModelSubscriptionTimesheetDayActivityEntryFilterInput
  $owner: String
) {
  onCreateTimesheetDayActivityEntry(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateTimesheetDayActivityEntrySubscriptionVariables,
  APITypes.OnCreateTimesheetDayActivityEntrySubscription
>;
export const onCreateTimesheetDayEntry = /* GraphQL */ `subscription OnCreateTimesheetDayEntry(
  $filter: ModelSubscriptionTimesheetDayEntryFilterInput
  $owner: String
) {
  onCreateTimesheetDayEntry(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateTimesheetDayEntrySubscriptionVariables,
  APITypes.OnCreateTimesheetDayEntrySubscription
>;
export const onCreateUser = /* GraphQL */ `subscription OnCreateUser(
  $filter: ModelSubscriptionUserFilterInput
  $owner: String
) {
  onCreateUser(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateUserSubscriptionVariables,
  APITypes.OnCreateUserSubscription
>;
export const onCreateWorkingContract = /* GraphQL */ `subscription OnCreateWorkingContract(
  $filter: ModelSubscriptionWorkingContractFilterInput
  $owner: String
) {
  onCreateWorkingContract(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateWorkingContractSubscriptionVariables,
  APITypes.OnCreateWorkingContractSubscription
>;
export const onCreateWorkingTimeModel = /* GraphQL */ `subscription OnCreateWorkingTimeModel(
  $filter: ModelSubscriptionWorkingTimeModelFilterInput
  $owner: String
) {
  onCreateWorkingTimeModel(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateWorkingTimeModelSubscriptionVariables,
  APITypes.OnCreateWorkingTimeModelSubscription
>;
export const onCreateWorkingTimeModelDay = /* GraphQL */ `subscription OnCreateWorkingTimeModelDay(
  $filter: ModelSubscriptionWorkingTimeModelDayFilterInput
  $owner: String
) {
  onCreateWorkingTimeModelDay(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateWorkingTimeModelDaySubscriptionVariables,
  APITypes.OnCreateWorkingTimeModelDaySubscription
>;
export const onCreateWorkingTimeModelDayActivityEntry = /* GraphQL */ `subscription OnCreateWorkingTimeModelDayActivityEntry(
  $filter: ModelSubscriptionWorkingTimeModelDayActivityEntryFilterInput
  $owner: String
) {
  onCreateWorkingTimeModelDayActivityEntry(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnCreateWorkingTimeModelDayActivityEntrySubscriptionVariables,
  APITypes.OnCreateWorkingTimeModelDayActivityEntrySubscription
>;
export const onDeleteEmploymentType = /* GraphQL */ `subscription OnDeleteEmploymentType(
  $filter: ModelSubscriptionEmploymentTypeFilterInput
  $owner: String
) {
  onDeleteEmploymentType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteEmploymentTypeSubscriptionVariables,
  APITypes.OnDeleteEmploymentTypeSubscription
>;
export const onDeleteGenderType = /* GraphQL */ `subscription OnDeleteGenderType(
  $filter: ModelSubscriptionGenderTypeFilterInput
  $owner: String
) {
  onDeleteGenderType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteGenderTypeSubscriptionVariables,
  APITypes.OnDeleteGenderTypeSubscription
>;
export const onDeleteJobTitleType = /* GraphQL */ `subscription OnDeleteJobTitleType(
  $filter: ModelSubscriptionJobTitleTypeFilterInput
  $owner: String
) {
  onDeleteJobTitleType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteJobTitleTypeSubscriptionVariables,
  APITypes.OnDeleteJobTitleTypeSubscription
>;
export const onDeleteLocation = /* GraphQL */ `subscription OnDeleteLocation(
  $filter: ModelSubscriptionLocationFilterInput
  $owner: String
) {
  onDeleteLocation(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteLocationSubscriptionVariables,
  APITypes.OnDeleteLocationSubscription
>;
export const onDeleteLocationActivityTask = /* GraphQL */ `subscription OnDeleteLocationActivityTask(
  $filter: ModelSubscriptionLocationActivityTaskFilterInput
  $owner: String
) {
  onDeleteLocationActivityTask(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteLocationActivityTaskSubscriptionVariables,
  APITypes.OnDeleteLocationActivityTaskSubscription
>;
export const onDeleteLocationActivityType = /* GraphQL */ `subscription OnDeleteLocationActivityType(
  $filter: ModelSubscriptionLocationActivityTypeFilterInput
  $owner: String
) {
  onDeleteLocationActivityType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteLocationActivityTypeSubscriptionVariables,
  APITypes.OnDeleteLocationActivityTypeSubscription
>;
export const onDeleteLocationDayCategory = /* GraphQL */ `subscription OnDeleteLocationDayCategory(
  $filter: ModelSubscriptionLocationDayCategoryFilterInput
  $owner: String
) {
  onDeleteLocationDayCategory(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteLocationDayCategorySubscriptionVariables,
  APITypes.OnDeleteLocationDayCategorySubscription
>;
export const onDeleteLocationUser = /* GraphQL */ `subscription OnDeleteLocationUser(
  $filter: ModelSubscriptionLocationUserFilterInput
  $owner: String
) {
  onDeleteLocationUser(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteLocationUserSubscriptionVariables,
  APITypes.OnDeleteLocationUserSubscription
>;
export const onDeleteOrganisation = /* GraphQL */ `subscription OnDeleteOrganisation(
  $filter: ModelSubscriptionOrganisationFilterInput
  $owner: String
) {
  onDeleteOrganisation(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteOrganisationSubscriptionVariables,
  APITypes.OnDeleteOrganisationSubscription
>;
export const onDeleteOrganisationActivityTask = /* GraphQL */ `subscription OnDeleteOrganisationActivityTask(
  $filter: ModelSubscriptionOrganisationActivityTaskFilterInput
  $owner: String
) {
  onDeleteOrganisationActivityTask(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteOrganisationActivityTaskSubscriptionVariables,
  APITypes.OnDeleteOrganisationActivityTaskSubscription
>;
export const onDeleteOrganisationActivityType = /* GraphQL */ `subscription OnDeleteOrganisationActivityType(
  $filter: ModelSubscriptionOrganisationActivityTypeFilterInput
  $owner: String
) {
  onDeleteOrganisationActivityType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteOrganisationActivityTypeSubscriptionVariables,
  APITypes.OnDeleteOrganisationActivityTypeSubscription
>;
export const onDeleteOrganisationDayCategory = /* GraphQL */ `subscription OnDeleteOrganisationDayCategory(
  $filter: ModelSubscriptionOrganisationDayCategoryFilterInput
  $owner: String
) {
  onDeleteOrganisationDayCategory(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteOrganisationDayCategorySubscriptionVariables,
  APITypes.OnDeleteOrganisationDayCategorySubscription
>;
export const onDeleteTimesheetDayActivityEntry = /* GraphQL */ `subscription OnDeleteTimesheetDayActivityEntry(
  $filter: ModelSubscriptionTimesheetDayActivityEntryFilterInput
  $owner: String
) {
  onDeleteTimesheetDayActivityEntry(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteTimesheetDayActivityEntrySubscriptionVariables,
  APITypes.OnDeleteTimesheetDayActivityEntrySubscription
>;
export const onDeleteTimesheetDayEntry = /* GraphQL */ `subscription OnDeleteTimesheetDayEntry(
  $filter: ModelSubscriptionTimesheetDayEntryFilterInput
  $owner: String
) {
  onDeleteTimesheetDayEntry(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteTimesheetDayEntrySubscriptionVariables,
  APITypes.OnDeleteTimesheetDayEntrySubscription
>;
export const onDeleteUser = /* GraphQL */ `subscription OnDeleteUser(
  $filter: ModelSubscriptionUserFilterInput
  $owner: String
) {
  onDeleteUser(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteUserSubscriptionVariables,
  APITypes.OnDeleteUserSubscription
>;
export const onDeleteWorkingContract = /* GraphQL */ `subscription OnDeleteWorkingContract(
  $filter: ModelSubscriptionWorkingContractFilterInput
  $owner: String
) {
  onDeleteWorkingContract(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteWorkingContractSubscriptionVariables,
  APITypes.OnDeleteWorkingContractSubscription
>;
export const onDeleteWorkingTimeModel = /* GraphQL */ `subscription OnDeleteWorkingTimeModel(
  $filter: ModelSubscriptionWorkingTimeModelFilterInput
  $owner: String
) {
  onDeleteWorkingTimeModel(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteWorkingTimeModelSubscriptionVariables,
  APITypes.OnDeleteWorkingTimeModelSubscription
>;
export const onDeleteWorkingTimeModelDay = /* GraphQL */ `subscription OnDeleteWorkingTimeModelDay(
  $filter: ModelSubscriptionWorkingTimeModelDayFilterInput
  $owner: String
) {
  onDeleteWorkingTimeModelDay(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteWorkingTimeModelDaySubscriptionVariables,
  APITypes.OnDeleteWorkingTimeModelDaySubscription
>;
export const onDeleteWorkingTimeModelDayActivityEntry = /* GraphQL */ `subscription OnDeleteWorkingTimeModelDayActivityEntry(
  $filter: ModelSubscriptionWorkingTimeModelDayActivityEntryFilterInput
  $owner: String
) {
  onDeleteWorkingTimeModelDayActivityEntry(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteWorkingTimeModelDayActivityEntrySubscriptionVariables,
  APITypes.OnDeleteWorkingTimeModelDayActivityEntrySubscription
>;
export const onUpdateEmploymentType = /* GraphQL */ `subscription OnUpdateEmploymentType(
  $filter: ModelSubscriptionEmploymentTypeFilterInput
  $owner: String
) {
  onUpdateEmploymentType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateEmploymentTypeSubscriptionVariables,
  APITypes.OnUpdateEmploymentTypeSubscription
>;
export const onUpdateGenderType = /* GraphQL */ `subscription OnUpdateGenderType(
  $filter: ModelSubscriptionGenderTypeFilterInput
  $owner: String
) {
  onUpdateGenderType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateGenderTypeSubscriptionVariables,
  APITypes.OnUpdateGenderTypeSubscription
>;
export const onUpdateJobTitleType = /* GraphQL */ `subscription OnUpdateJobTitleType(
  $filter: ModelSubscriptionJobTitleTypeFilterInput
  $owner: String
) {
  onUpdateJobTitleType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateJobTitleTypeSubscriptionVariables,
  APITypes.OnUpdateJobTitleTypeSubscription
>;
export const onUpdateLocation = /* GraphQL */ `subscription OnUpdateLocation(
  $filter: ModelSubscriptionLocationFilterInput
  $owner: String
) {
  onUpdateLocation(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateLocationSubscriptionVariables,
  APITypes.OnUpdateLocationSubscription
>;
export const onUpdateLocationActivityTask = /* GraphQL */ `subscription OnUpdateLocationActivityTask(
  $filter: ModelSubscriptionLocationActivityTaskFilterInput
  $owner: String
) {
  onUpdateLocationActivityTask(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateLocationActivityTaskSubscriptionVariables,
  APITypes.OnUpdateLocationActivityTaskSubscription
>;
export const onUpdateLocationActivityType = /* GraphQL */ `subscription OnUpdateLocationActivityType(
  $filter: ModelSubscriptionLocationActivityTypeFilterInput
  $owner: String
) {
  onUpdateLocationActivityType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateLocationActivityTypeSubscriptionVariables,
  APITypes.OnUpdateLocationActivityTypeSubscription
>;
export const onUpdateLocationDayCategory = /* GraphQL */ `subscription OnUpdateLocationDayCategory(
  $filter: ModelSubscriptionLocationDayCategoryFilterInput
  $owner: String
) {
  onUpdateLocationDayCategory(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateLocationDayCategorySubscriptionVariables,
  APITypes.OnUpdateLocationDayCategorySubscription
>;
export const onUpdateLocationUser = /* GraphQL */ `subscription OnUpdateLocationUser(
  $filter: ModelSubscriptionLocationUserFilterInput
  $owner: String
) {
  onUpdateLocationUser(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateLocationUserSubscriptionVariables,
  APITypes.OnUpdateLocationUserSubscription
>;
export const onUpdateOrganisation = /* GraphQL */ `subscription OnUpdateOrganisation(
  $filter: ModelSubscriptionOrganisationFilterInput
  $owner: String
) {
  onUpdateOrganisation(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateOrganisationSubscriptionVariables,
  APITypes.OnUpdateOrganisationSubscription
>;
export const onUpdateOrganisationActivityTask = /* GraphQL */ `subscription OnUpdateOrganisationActivityTask(
  $filter: ModelSubscriptionOrganisationActivityTaskFilterInput
  $owner: String
) {
  onUpdateOrganisationActivityTask(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateOrganisationActivityTaskSubscriptionVariables,
  APITypes.OnUpdateOrganisationActivityTaskSubscription
>;
export const onUpdateOrganisationActivityType = /* GraphQL */ `subscription OnUpdateOrganisationActivityType(
  $filter: ModelSubscriptionOrganisationActivityTypeFilterInput
  $owner: String
) {
  onUpdateOrganisationActivityType(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateOrganisationActivityTypeSubscriptionVariables,
  APITypes.OnUpdateOrganisationActivityTypeSubscription
>;
export const onUpdateOrganisationDayCategory = /* GraphQL */ `subscription OnUpdateOrganisationDayCategory(
  $filter: ModelSubscriptionOrganisationDayCategoryFilterInput
  $owner: String
) {
  onUpdateOrganisationDayCategory(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateOrganisationDayCategorySubscriptionVariables,
  APITypes.OnUpdateOrganisationDayCategorySubscription
>;
export const onUpdateTimesheetDayActivityEntry = /* GraphQL */ `subscription OnUpdateTimesheetDayActivityEntry(
  $filter: ModelSubscriptionTimesheetDayActivityEntryFilterInput
  $owner: String
) {
  onUpdateTimesheetDayActivityEntry(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateTimesheetDayActivityEntrySubscriptionVariables,
  APITypes.OnUpdateTimesheetDayActivityEntrySubscription
>;
export const onUpdateTimesheetDayEntry = /* GraphQL */ `subscription OnUpdateTimesheetDayEntry(
  $filter: ModelSubscriptionTimesheetDayEntryFilterInput
  $owner: String
) {
  onUpdateTimesheetDayEntry(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateTimesheetDayEntrySubscriptionVariables,
  APITypes.OnUpdateTimesheetDayEntrySubscription
>;
export const onUpdateUser = /* GraphQL */ `subscription OnUpdateUser(
  $filter: ModelSubscriptionUserFilterInput
  $owner: String
) {
  onUpdateUser(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateUserSubscriptionVariables,
  APITypes.OnUpdateUserSubscription
>;
export const onUpdateWorkingContract = /* GraphQL */ `subscription OnUpdateWorkingContract(
  $filter: ModelSubscriptionWorkingContractFilterInput
  $owner: String
) {
  onUpdateWorkingContract(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateWorkingContractSubscriptionVariables,
  APITypes.OnUpdateWorkingContractSubscription
>;
export const onUpdateWorkingTimeModel = /* GraphQL */ `subscription OnUpdateWorkingTimeModel(
  $filter: ModelSubscriptionWorkingTimeModelFilterInput
  $owner: String
) {
  onUpdateWorkingTimeModel(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateWorkingTimeModelSubscriptionVariables,
  APITypes.OnUpdateWorkingTimeModelSubscription
>;
export const onUpdateWorkingTimeModelDay = /* GraphQL */ `subscription OnUpdateWorkingTimeModelDay(
  $filter: ModelSubscriptionWorkingTimeModelDayFilterInput
  $owner: String
) {
  onUpdateWorkingTimeModelDay(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateWorkingTimeModelDaySubscriptionVariables,
  APITypes.OnUpdateWorkingTimeModelDaySubscription
>;
export const onUpdateWorkingTimeModelDayActivityEntry = /* GraphQL */ `subscription OnUpdateWorkingTimeModelDayActivityEntry(
  $filter: ModelSubscriptionWorkingTimeModelDayActivityEntryFilterInput
  $owner: String
) {
  onUpdateWorkingTimeModelDayActivityEntry(filter: $filter, owner: $owner) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateWorkingTimeModelDayActivityEntrySubscriptionVariables,
  APITypes.OnUpdateWorkingTimeModelDayActivityEntrySubscription
>;
