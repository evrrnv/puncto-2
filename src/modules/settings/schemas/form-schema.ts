import { z } from 'zod';

export const postalAddressSchema = {
  street: z
    .string()
    .min(3, 'Street must be at least 3 characters')
    .max(100, 'Street must be at most 100 characters'),

  houseNumber: z
    .string()
    .min(1, 'House number is required')
    .max(10, 'House number must be at most 10 characters'),

  addressSuffix: z
    .string()
    .max(20, 'Address suffix must be at most 20 characters')
    .optional(),

  postalCode: z
    .string()
    .regex(/^\d{4,6}$/, 'Postal code must be 4 to 6 digits'),

  city: z
    .string()
    .min(2, 'City must be at least 2 characters')
    .max(50, 'City must be at most 50 characters'),

  country: z
    .string()
    .length(
      3,
      'Country must be a 3-letter ISO 3166-1 alpha-3 (e.g., DEU, AUT, USA)',
    ),
} as const;
