import { ZodSchema } from 'zod';

export const validateField =
  (schema: ZodSchema) =>
  ({ value }: { value: unknown }) => {
    const result = schema.safeParse(value);
    return result.success ? undefined : result.error.errors[0]?.message;
  };

validateField.handlers = (schema: ZodSchema) => ({
  onChange: validateField(schema),
  onSubmit: validateField(schema),
});
export type ValidateField = typeof validateField;
