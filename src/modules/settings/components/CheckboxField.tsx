import { useStore } from '@tanstack/react-form';
import { nanoid } from 'nanoid';

import { CheckboxLabel, Text } from '@/components';

import { useFieldContext } from '../hooks/form-context';

interface CheckboxFieldProps {
  label: string;
  required?: boolean;
  id?: string;
  error?: string;
  className?: string;
  description?: string;
}

export default function CheckboxField({
  label,
  className = '',
  description,
  required = false,
  id,
}: CheckboxFieldProps) {
  const field = useFieldContext<boolean>();
  const errors = useStore(field.store, (state) => state.meta.errors);
  const checkboxId =
    id ??
    (typeof label === 'string'
      ? `checkbox-${label.toLowerCase().replace(/\s+/g, '-')}`
      : `checkbox-${nanoid()}`);

  return (
    <div className="mb-6">
      <CheckboxLabel
        label={
          <>
            {label}
            {required && (
              <Text as="label" variant="danger" size="sm" className="ml-1">
                *
              </Text>
            )}
          </>
        }
        id={checkboxId}
        checked={field.state.value}
        onChange={field.handleChange}
        className={className}
      />
      {description && (
        <Text size="sm" variant="subtle" className="mb-2">
          {description}
        </Text>
      )}
      {errors.map((error: string) => (
        <Text key={error} variant="danger" size="sm" className="mt-2">
          {error}
        </Text>
      ))}
    </div>
  );
}
