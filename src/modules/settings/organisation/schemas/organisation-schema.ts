import { z } from 'zod';

export const organisationGeneralInformationSchema = {
  name: z
    .string()
    .min(2, 'Organisation name must be at least 2 characters')
    .max(100, 'Organisation name must be at most 100 characters'),
  description: z
    .string()
    .max(1000, 'Description must be at most 1000 characters')
    .optional(),
  industry: z.string().min(1, 'Please select an industry').optional(),
} as const;

export const organisationGeneralSettingsSchema = {
  currency: z.string().min(1, 'Please select a currency'),
  timezone: z.string().min(1, 'Please select a timezone'),
  weekConfig: z.string().min(1, 'Please select a week configuration'),
  lang: z.string().min(1, 'Please select a language'),
} as const;

export const organisationLegalInformationSchema = {
  isHeadquarters: z.boolean().optional().default(false),
  managingDirectorFirstName: z
    .string()
    .min(2, 'Managing director first name must be at least 2 characters')
    .max(100, 'Managing director first name must be at most 100 characters')
    .optional(),
  managingDirectorLastName: z
    .string()
    .min(2, 'Managing director last name must be at least 2 characters')
    .max(100, 'Managing director last name must be at most 100 characters')
    .optional(),
  legalName: z
    .string()
    .min(2, 'Legal name must be at least 2 characters')
    .max(100, 'Legal name must be at most 100 characters')
    .optional(),
  legalForm: z
    .string()
    .min(2, 'Legal form must be at least 2 characters')
    .max(100, 'Legal form must be at most 100 characters')
    .optional(),
  registrationNumber: z
    .string()
    .min(2, 'Registration number must be at least 2 characters')
    .max(100, 'Registration number must be at most 100 characters')
    .optional(),
  vatId: z
    .string()
    .min(2, 'VAT ID must be at least 2 characters')
    .max(100, 'VAT ID must be at most 100 characters')
    .optional(),
} as const;

export const organisationContactInformationSchema = {
  contactPersonFirstName: z
    .string()
    .min(2, 'Contact person first name must be at least 2 characters')
    .max(100, 'Contact person first name must be at most 100 characters')
    .optional(),
  contactPersonLastName: z
    .string()
    .min(2, 'Contact person last name must be at least 2 characters')
    .max(100, 'Contact person last name must be at most 100 characters')
    .optional(),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .max(20, 'Phone number must be at most 20 characters'),
  email: z
    .string()
    .email('Invalid email address')
    .max(100, 'Email must be at most 100 characters'),
  website: z
    .string()
    .url('Invalid URL')
    .max(100, 'Website must be at most 100 characters')
    .optional(),
} as const;

export const organisationContractTypeSchema = {
  label: z
    .string()
    .min(3, 'Label must be at least 3 characters')
    .max(100, 'Label must be at most 100 characters'),
} as const;

export const organisationGenderTypeSchema = {
  label: z
    .string()
    .min(3, 'Label must be at least 3 characters')
    .max(100, 'Label must be at most 100 characters'),
} as const;

export const organisationJobTitleTypeSchema = {
  label: z
    .string()
    .min(3, 'Label must be at least 3 characters')
    .max(100, 'Label must be at most 100 characters'),
} as const;

export const organisationTaskTypeSchema = {
  assignment: z
    .string()
    .min(3, 'Assignment must be at least 3 characters')
    .max(100, 'Assignment must be at most 100 characters'),

  validity: z
    .string()
    .min(1, 'Standort is required')
    .max(20, 'Standort must be at most 20 characters'),
} as const;

export const organisationActivityTypeSchema = {
  label: z
    .string()
    .min(3, 'Label must be at least 3 characters')
    .max(100, 'Label must be at most 100 characters'),
} as const;

export const organisationDayTypeSchema = {
  label: z
    .string()
    .min(3, 'Label must be at least 3 characters')
    .max(100, 'Label must be at most 100 characters'),
} as const;

export const organisationWorkingTimeModelSchema = {
  name: z
    .string()
    .min(3, 'Name must be at least 3 characters')
    .max(100, 'Name must be at most 100 characters'),
  description: z
    .string()
    .max(1000, 'Description must be at most 1000 characters')
    .optional(),
  isActive: z.boolean({
    invalid_type_error: 'Status must be true or false',
  }),
  employeesSelection: z
    .array(z.string().min(1))
    .min(1, 'Please select at least one employee'),
} as const;
