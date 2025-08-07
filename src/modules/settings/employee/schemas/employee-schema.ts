import { isValid, parseISO, isBefore } from 'date-fns';
import { z } from 'zod';

import { GenderData } from '@/modules/timesheet/TimeSheetData';

const GENDER_IDS = GenderData.filter((g) => g.isActive).map((g) => g.id) as [
  string,
  ...string[],
];

export const employeeAccountSettingsSchema = {
  email: z
    .string()
    .email('Invalid email address')
    .min(5, 'Email must be at least 5 characters'),

  currentPassword: z
    .string()
    .min(5, 'Current password must be at least 5 characters'),

  newPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .refine((val) => /[A-Za-z]/.test(val), {
      message: 'Password must contain at least one letter',
    })
    .refine((val) => /\d/.test(val), {
      message: 'Password must contain at least one number',
    })
    .refine((val) => /[@$!%*#?&]/.test(val), {
      message: 'Password must contain at least one special character',
    }),

  newPasswordRepeat: z
    .string()
    .min(8, 'Password must be at least 8 characters'),
} as const;

export const employeeStatusSchema = {
  isActive: z.boolean({
    invalid_type_error: 'Status must be true or false',
  }),
} as const;

export const employeeGeneralInformationSchema = {
  gender: z.enum(GENDER_IDS, {
    errorMap: () => ({ message: 'Please select a valid gender' }),
  }),

  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be at most 50 characters'),

  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be at most 50 characters'),

  email: z.string().email('Invalid email address'),

  emailPrivat: z.string().email('Invalid email address').optional(),

  phone: z.union([
    z.literal(''),
    z
      .string()
      .min(8, 'Phone number must be at least 8 characters')
      .max(20, 'Phone number must be at most 20 characters')
      .regex(/^\+?[0-9\s\-()]*$/, 'Invalid phone number format'),
  ]),

  born: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in the format YYYY-MM-DD')
    .refine(
      (val) => {
        const date = parseISO(val);
        return isValid(date) && isBefore(date, new Date());
      },
      { message: 'Date must be valid and in the past' },
    ),
} as const;
