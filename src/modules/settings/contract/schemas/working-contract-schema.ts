import { isBefore } from 'date-fns';
import { z } from 'zod';

export const workingContractDateSchema = z.preprocess(
  (val) => new Date(val as string),
  z.date().refine((date) => !isBefore(date, new Date(2000, 0, 1)), {
    message: 'Date cannot be before year 2000',
  }),
);

export const workingContractOptionalDate = z.preprocess(
  (val) => {
    if (!val) return undefined;
    const date = new Date(val as string);
    return isNaN(date.getTime()) ? undefined : date;
  },
  z
    .date()
    .optional()
    .refine(
      (date) => {
        if (!date) return true;
        return !isBefore(date, new Date(2000, 0, 1));
      },
      { message: 'Date cannot be before year 2000' },
    ),
);

export const workingContractGeneralSchema = {
  employmentName: z
    .string()
    .min(3, 'Name must be at least 3 characters')
    .max(100, 'Name must be at most 100 characters'),

  employmentDescription: z
    .string()
    .max(1000, 'Description must be at most 1000 characters')
    .optional(),
} as const;

export const workingContractConditionsSchema = {
  employmentPosition: z.string().min(1, 'Make a choice'),
  employmentType: z.string().min(1, 'Make a choice'),

  employmentStartDate: workingContractDateSchema,

  isStartDate: z.preprocess(
    (val) => val === 'true' || val === true,
    z.boolean(),
  ),

  employmentEndDate: workingContractOptionalDate,

  isTrialPeriod: z.preprocess(
    (val) => val === 'true' || val === true,
    z.boolean(),
  ),

  employmentTrialPeriodDate: workingContractOptionalDate,
} as const;

export const workingContractWorkingTimeModelSchema = {
  workingTimeMode: z.enum(['simple', 'model'], {
    required_error: 'Please select a mode.',
    invalid_type_error: 'Der Modus muss "simple" oder "model" sein.',
  }),
  workingHoursPerPeriod: z.preprocess(
    (val) => {
      if (typeof val === 'string') return parseFloat(val);
      return val;
    },
    z
      .number({
        invalid_type_error: 'Working hours must be a number',
      })
      .optional(),
  ),
  workingHoursPeriodType: z
    .string({
      required_error: 'Working week is required',
      invalid_type_error: 'Working week must be a string',
    })
    .min(1, 'Working week must be specified')
    .trim(),

  maxHoursPerWeek: z.preprocess(
    (val) => {
      if (typeof val === 'string') return parseFloat(val);
      return val;
    },

    z
      .number({
        required_error: 'Max hours per week is required',
        invalid_type_error: 'Max hours per week must be a number',
      })
      .min(1, 'Max hours per week must be at least 1')
      .max(168, 'Max hours per week cannot exceed 168 (24 * 7)')
      .transform((val) => (isNaN(val) ? undefined : val))
      .refine((val) => val === undefined || (val && Number.isInteger(val)), {
        message: 'Max hours per week must be a whole number',
      }),
  ),

  maxHoursPerYear: z.preprocess(
    (val) => {
      if (typeof val === 'string') return parseFloat(val);
      return val;
    },
    z
      .number({
        required_error: 'Max hours per year is required',
        invalid_type_error: 'Max hours per year must be a number',
      })
      .min(1, 'Max hours per year must be at least 1')
      .max(8760, 'Max hours per year cannot exceed 8760 (24 * 365)')
      .transform((val) => (isNaN(val) ? undefined : val))
      .refine((val) => val === undefined || (val && Number.isInteger(val)), {
        message: 'Max hours per year must be a whole number',
      }),
  ),
} as const;

export const workingContractStatusDeletionSchema = {
  isActive: z.boolean({
    invalid_type_error: 'Status must be true or false',
  }),
} as const;
