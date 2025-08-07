import { useStore } from '@tanstack/react-form';

import { DatePicker, Text } from '@/components';

import { useFieldContext } from '../hooks/form-context';

interface DateFormProps {
  label: string;
  required?: boolean;
  readOnly?: boolean;
  className?: string;
  description?: string;
}

export default function DateForm({
  label,
  readOnly,
  className,
  description,
  required = false,
}: DateFormProps) {
  const field = useFieldContext<Date | null>();
  const errors = useStore(field.store, (state) => state.meta.errors);

  return (
    <div className="mb-6">
      <Text size="sm" className="mb-2">
        {label}
        {required && (
          <Text as="label" variant="danger" size="sm" className="ml-1">
            *
          </Text>
        )}
      </Text>
      {description && (
        <Text size="xs" variant="subtle" className="pb-4">
          {description}
        </Text>
      )}
      <DatePicker
        value={field.state.value}
        onChange={(date) => field.handleChange(date)}
        readOnly={readOnly}
        className={`${className} ${readOnly ? 'bg-gray-100 text-gray-500' : ''}`}
      />

      {errors.map((error: string) => (
        <Text key={error} variant="danger" size="xs" className="mt-2">
          {error}
        </Text>
      ))}
    </div>
  );
}
