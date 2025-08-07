import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

import { addCognitoUser } from '../functions/auth/add-cognito-user/resource';
import { blockCognitoUser } from '../functions/auth/block-cognito-user/resource';
import { deleteCognitoUser } from '../functions/auth/delete-cognito-user/resource';
import { listCognitoUsers } from '../functions/auth/list-cognito-users/resource';
import { updateCognitoUser } from '../functions/auth/update-cognito-user/resource';

const schema = a
  .schema({
    // ===== Custom Types =====

    Address: a.customType({
      streetName: a.string().required(),
      houseNumber: a.string().required(),
      additionalAddressInfo: a.string(),
      postalCode: a.string().required(),
      city: a.string().required(),
      state: a.string(),
      country: a.string().required(),
    }),

    UserSettings: a.customType({
      tableTheme: a.string().required(),
      tableSpacing: a.string().required(),
    }),

    CognitoUserGroup: a.customType({
      GroupName: a.string().required(),
      Description: a.string().required(),
      UserPoolId: a.string().required(),
      CreationDate: a.string().required(),
      LastModifiedDate: a.string().required(),
      Precedence: a.integer().required(),
    }),

    CognitoUser: a.customType({
      username: a.string().required(),
      createDate: a.string().required(),
      enabled: a.boolean().required(),
      userStatus: a.string().required(),
      salutation: a.string().required(),
      emailVerified: a.boolean().required(),
      customUsername: a.string().required(),
      userSUB: a.string().required(),
      firstName: a.string().required(),
      lastName: a.string().required(),
      phone: a.string().required(),
      fax: a.string().required(),
      email: a.string().required(),
      group: a.string().required(),
      groups: a.ref('CognitoUserGroup').required().array().required(),
      userID: a.string().required(),
    }),

    S3Resource: a.customType({
      s3ResourceID: a.string().required(),
      type: a.string().required(),
      extension: a.string().required(),
      size: a.integer().required(),
      preview: a.string().required(),
      bucket: a.string().required(),
      key: a.string().required(),
      region: a.string().required(),
      fromDatabase: a.boolean().required(),
      uploadStatus: a.boolean().required(),
      uploading: a.boolean().required(),
      processing: a.boolean().required(),
      safeSearchRequestSuccess: a.boolean().required(),
      isSafeSearch: a.boolean().required(),
    }),

    // userSettings: a.ref('UserSettings'),
    // cognitoUser: a.ref('CognitoUser'),
    // cognitoUserGroup: a.ref('CognitoUserGroup'),
    // avatar: a.ref('S3Resource'),

    // ===== Models =====

    GenderType: a
      .model({
        genderTypeLabel: a.string().required(),
        genderTypeIsActive: a.boolean().required(),
        organisationID: a.id().required(),
        organisation: a.belongsTo('Organisation', 'organisationID'),
        users: a.hasMany('User', 'genderTypeID'),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    TimeFormat: a.enum(['TWELVE_HOUR', 'TWENTY_FOUR_HOUR']),

    WeekConfig: a.enum(['day', 'week']),

    Organisation: a
      .model({
        organisationName: a.string().required(),
        description: a.string(),
        industry: a.string().required(),
        currency: a.string().required(),
        timezone: a.string().required(),
        timeFormat: a.ref('TimeFormat').required(),
        language: a.string().required(),
        weekConfig: a.ref('WeekConfig').required(),
        automaticWorkingTimeApproval: a.boolean().required(),
        showDayCommentField: a.boolean().required(),
        organisationActivityTasks: a.hasMany(
          'OrganisationActivityTask',
          'organisationID',
        ),
        organisationDayCategories: a.hasMany(
          'OrganisationDayCategory',
          'organisationID',
        ),
        organisationActivityTypes: a.hasMany(
          'OrganisationActivityType',
          'organisationID',
        ),
        locations: a.hasMany('Location', 'organisationID'),
        genderTypes: a.hasMany('GenderType', 'organisationID'),
        jobTitleTypes: a.hasMany('JobTitleType', 'organisationID'),
        employmentTypes: a.hasMany('EmploymentType', 'organisationID'),
        users: a.hasMany('User', 'organisationID'),
        workingTimeModels: a.hasMany('WorkingTimeModel', 'organisationID'),
        headquarterLocationID: a.id(),
        headquarterLocation: a.belongsTo('Location', 'headquarterLocationID'),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    OrganisationActivityType: a
      .model({
        activityTypeLabel: a.string().required(),
        activityTypeBillable: a.boolean().required(),
        showCommentTextarea: a.boolean().required(),
        showTaskSelectField: a.boolean().required(),
        activityTypeIsActive: a.boolean().required(),
        organisationID: a.id().required(),
        organisation: a.belongsTo('Organisation', 'organisationID'),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    LocationActivityType: a
      .model({
        activityTypeLabel: a.string().required(),
        activityTypeBillable: a.boolean().required(),
        showCommentTextarea: a.boolean().required(),
        showTaskSelectField: a.boolean().required(),
        activityTypeIsActive: a.boolean().required(),
        locationID: a.id().required(),
        location: a.belongsTo('Location', 'locationID'),
        workingTimeModelDayActivityEntries: a.hasMany(
          'WorkingTimeModelDayActivityEntry',
          'locationActivityTypeID',
        ),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    OrganisationActivityTask: a
      .model({
        activityTaskName: a.string().required(),
        description: a.string(),
        organisationID: a.id().required(),
        organisation: a.belongsTo('Organisation', 'organisationID'),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    LocationActivityTask: a
      .model({
        activityTaskName: a.string().required(),
        description: a.string(),
        locationID: a.id().required(),
        location: a.belongsTo('Location', 'locationID'),
        timesheetDayActivityEntries: a.hasMany(
          'TimesheetDayActivityEntry',
          'locationActivityTaskID',
        ),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    OrganisationDayCategory: a
      .model({
        dayCategoryLabel: a.string().required(),
        dayCategoryBillable: a.boolean().required(),
        dayCategoryIsActive: a.boolean().required(),
        organisationID: a.id().required(),
        organisation: a.belongsTo('Organisation', 'organisationID'),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    LocationDayCategory: a
      .model({
        dayCategoryLabel: a.string().required(),
        dayCategoryBillable: a.boolean().required(),
        dayCategoryIsActive: a.boolean().required(),
        locationID: a.id().required(),
        location: a.belongsTo('Location', 'locationID'),
        timesheetDayEntries: a.hasMany(
          'TimesheetDayEntry',
          'locationDayCategoryID',
        ),
        workingTimeModelDays: a.hasMany(
          'WorkingTimeModelDay',
          'locationDayCategoryID',
        ),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    Location: a
      .model({
        locationName: a.string().required(),
        description: a.string(),
        locationIsActive: a.boolean().required(),
        phoneNumber: a.string(),
        contactPersonFirstName: a.string(),
        contactPersonLastName: a.string(),
        website: a.string(),
        legalName: a.string(),
        registrationNumber: a.string(),
        vatID: a.string(),
        legalForm: a.string(),
        managingDirectorFirstName: a.string(),
        managingDirectorLastName: a.string(),
        email: a.string(),
        automaticWorkingTimeApproval: a.boolean(),
        showDayCommentField: a.boolean(),
        locationDayCategories: a.hasMany('LocationDayCategory', 'locationID'),
        locationActivityTypes: a.hasMany('LocationActivityType', 'locationID'),
        locationActivityTasks: a.hasMany('LocationActivityTask', 'locationID'),
        organisationID: a.id().required(),
        organisation: a.belongsTo('Organisation', 'organisationID'),
        address: a.ref('Address'),
        users: a.hasMany('LocationUser', 'locationID'),
        isHeadquarter: a.hasOne('Organisation', 'headquarterLocationID'),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    LocationUser: a
      .model({
        userID: a.id().required(),
        user: a.belongsTo('User', 'userID'),
        locationID: a.id().required(),
        location: a.belongsTo('Location', 'locationID'),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    User: a
      .model({
        username: a.string().required(),
        isUserActive: a.boolean().required(),
        cognitoID: a.string().required(),
        firstName: a.string().required(),
        lastName: a.string().required(),
        emailWork: a.email().required(),
        emailPrivate: a.email(),
        lastActive: a.timestamp().required(),
        phoneNumber: a.string(),
        birthday: a.string(),
        timeFormat: a.ref('TimeFormat'),
        address: a.ref('Address'),
        avatar: a.ref('S3Resource'),
        locations: a.hasMany('LocationUser', 'userID'),
        userSettings: a.ref('UserSettings'),
        cognitoUser: a.ref('CognitoUser'),
        cognitoUserGroup: a.ref('CognitoUserGroup'),
        genderTypeID: a.id(),
        genderType: a.belongsTo('GenderType', 'genderTypeID'),
        workingContracts: a.hasMany('WorkingContract', 'userID'),
        organisationID: a.id().required(),
        organisation: a.belongsTo('Organisation', 'organisationID'),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    WorkingContractStatus: a.enum([
      'draft',
      'active',
      'inactive',
      'expired',
      'terminated',
    ]),

    SalaryPaymentFrequency: a.enum([
      'hourly',
      'daily',
      'weekly',
      'monthly',
      'yearly',
    ]),

    WorkingTimeMode: a.enum(['hoursOnly', 'model']),

    WorkingHoursPeriodType: a.enum([
      'hourly',
      'daily',
      'weekly',
      'monthly',
      'yearly',
    ]),

    WorkingContract: a
      .model({
        workingContractName: a.string().required(),
        description: a.string(),
        workingContractStatus: a.ref('WorkingContractStatus').required(),
        workingContractStartDate: a.date(),
        workingContractEndDate: a.date(),
        salaryAmount: a.integer(),
        salaryCurrency: a.string(),
        salaryPaymentFrequency: a.ref('SalaryPaymentFrequency'),
        hasTrialPeriod: a.boolean().required(),
        trialPeriodEndDate: a.date(),
        workingTimeMode: a.ref('WorkingTimeMode'),
        workingHoursPerPeriod: a.integer(),
        workingHoursPeriodType: a.ref('WorkingHoursPeriodType'),
        maxWorkingHoursPerWeek: a.integer(),
        maxWorkingHoursPerYear: a.integer(),
        userID: a.id().required(),
        user: a.belongsTo('User', 'userID'),
        jobTitleTypeID: a.id(),
        jobTitleType: a.belongsTo('JobTitleType', 'jobTitleTypeID'),
        workingTimeModelID: a.id(),
        workingTimeModel: a.belongsTo('WorkingTimeModel', 'workingTimeModelID'),
        employmentTypeID: a.id(),
        employmentType: a.belongsTo('EmploymentType', 'employmentTypeID'),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    WorkingTimeModel: a
      .model({
        workingTimeModelName: a.string().required(),
        description: a.string(),
        workingTimeModelIsActive: a.boolean().required(),
        organisationID: a.id().required(),
        organisation: a.belongsTo('Organisation', 'organisationID'),
        workingContracts: a.hasMany('WorkingContract', 'workingTimeModelID'),
        workingTimeModelDays: a.hasMany(
          'WorkingTimeModelDay',
          'workingTimeModelID',
        ),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    Weekday: a.enum([
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ]),

    WorkingTimeModelDay: a
      .model({
        weekday: a.ref('Weekday').required(),
        workingTimeModelDayActivityEntries: a.hasMany(
          'WorkingTimeModelDayActivityEntry',
          'workingTimeModelDayID',
        ),
        workingTimeModelID: a.id().required(),
        workingTimeModel: a.belongsTo('WorkingTimeModel', 'workingTimeModelID'),
        locationDayCategoryID: a.id().required(),
        locationDayCategory: a.belongsTo(
          'LocationDayCategory',
          'locationDayCategoryID',
        ),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    WorkingTimeModelType: a.enum(['fixed', 'flexible']),

    WorkingTimeModelDayActivityEntry: a
      .model({
        workingTimeModelType: a.ref('WorkingTimeModelType').required(),
        requestedActivityClockStartTime: a.datetime(),
        requestedActivityClockEndTime: a.datetime(),
        requestedActivityDuration: a.time(),
        locationActivityTypeID: a.id().required(),
        locationActivityType: a.belongsTo(
          'LocationActivityType',
          'locationActivityTypeID',
        ),
        workingTimeModelDayID: a.id().required(),
        workingTimeModelDay: a.belongsTo(
          'WorkingTimeModelDay',
          'workingTimeModelDayID',
        ),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    DayEntryStatus: a.enum(['new', 'pending', 'approved', 'rejected']),

    TimesheetDayEntry: a
      .model({
        dayDate: a.datetime().required(),
        dayEntryStatus: a.ref('DayEntryStatus').required(),
        locationDayCategoryID: a.id().required(),
        locationDayCategory: a.belongsTo(
          'LocationDayCategory',
          'locationDayCategoryID',
        ),
        timesheetDayActivityEntries: a.hasMany(
          'TimesheetDayActivityEntry',
          'timesheetDayEntryID',
        ),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    DeviceType: a.enum(['mobile', 'tablet', 'desktop', 'other']),

    TimesheetDayActivityEntry: a
      .model({
        recordedActivityClockStartTime: a.datetime(),
        recordedActivityClockEndTime: a.datetime(),
        sameActivityOrder: a.integer().required(),
        recordedDevice: a.ref('DeviceType'),
        timesheetDayEntryID: a.id().required(),
        timesheetDayEntry: a.belongsTo(
          'TimesheetDayEntry',
          'timesheetDayEntryID',
        ),
        locationActivityTaskID: a.id().required(),
        locationActivityTask: a.belongsTo(
          'LocationActivityTask',
          'locationActivityTaskID',
        ),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    JobTitleType: a
      .model({
        JobTitleTypeLabel: a.string().required(),
        JobTitleTypeIsActive: a.boolean().required(),
        organisationID: a.id().required(),
        organisation: a.belongsTo('Organisation', 'organisationID'),
        workingContracts: a.hasMany('WorkingContract', 'jobTitleTypeID'),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    EmploymentType: a
      .model({
        employmentTypeLabel: a.string().required(),
        employmentTypeIsActive: a.boolean().required(),
        organisationID: a.id().required(),
        organisation: a.belongsTo('Organisation', 'organisationID'),
        workingContracts: a.hasMany('WorkingContract', 'employmentTypeID'),
      })
      .authorization((allow) => [allow.owner(), allow.groups(['Admin'])]),

    // ============ Queries ============ //

    addCognitoUser: a
      .query()
      .arguments({
        salutation: a.string().required(),
        firstName: a.string().required(),
        lastName: a.string().required(),
        temporaryPassword: a.string().required(),
        userID: a.id().required(),
        phone: a.string().required(),
        username: a.string().required(),
        email: a.string().required(),
        groups: a.string().required().array().required(),
      })
      .returns(a.ref('CognitoUser'))
      .authorization((allow) => [allow.groups(['Admin'])])
      .handler(a.handler.function(addCognitoUser)),

    updateCognitoUser: a
      .query()
      .arguments({
        changePassword: a.boolean().required(),
        password: a.string().required(),
        groups: a.string().required().array().required(),
        salutation: a.string().required(),
        firstName: a.string().required(),
        lastName: a.string().required(),
        phone: a.string().required(),
        username: a.string().required(),
      })
      .returns(a.ref('CognitoUser'))
      .authorization((allow) => [allow.groups(['Admin'])])
      .handler(a.handler.function(updateCognitoUser)),

    deleteCognitoUser: a
      .query()
      .arguments({
        username: a.string().required(),
      })
      .returns(a.ref('CognitoUser'))
      .authorization((allow) => [allow.groups(['Admin'])])
      .handler(a.handler.function(deleteCognitoUser)),

    blockCognitoUser: a
      .query()
      .arguments({
        blocked: a.boolean().required(),
        username: a.string().required(),
      })
      .returns(a.ref('CognitoUser'))
      .authorization((allow) => [allow.groups(['Admin'])])
      .handler(a.handler.function(blockCognitoUser)),

    listCognitoUsers: a
      .query()
      .returns(a.ref('CognitoUser').required().array().required())
      .authorization((allow) => [allow.groups(['Admin'])])
      .handler(a.handler.function(listCognitoUsers)),

    ServiceResponse: a.customType({
      service: a.string().required(),
      result: a.boolean().required(),
    }),
  })
  .authorization((allow) => [allow.groups(['Admin'])]);

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  name: 'puncto',
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
