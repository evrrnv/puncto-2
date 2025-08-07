import { useStore } from '@tanstack/react-form';

import { Input, Text } from '@/components';

import { useFieldContext } from '../hooks/form-context';

interface TextFieldProps {
  label: string;
  required?: boolean;
  type?: string;
  readOnly?: boolean;
  className?: string;
  description?: string;
}

export default function TextField({
  label,
  type = 'text',
  readOnly,
  className,
  description,
  required = false,
}: TextFieldProps) {
  const field = useFieldContext<string>();
  const errors = useStore(field.store, (state) => state.meta.errors);

  return (
    <div className="mb-6">
      {description && (
        <Text size="xs" variant="subtle" className="mb-2">
          {description}
        </Text>
      )}
      <Input
        type={type}
        value={field.state.value}
        onChange={(e) => field.handleChange(e.target.value)}
        readOnly={readOnly}
        error={errors[0]}
        label={label}
        required={required}
        className={`${className} ${readOnly ? 'bg-gray-100 text-gray-500' : ''}`}
      />
    </div>
  );
}
