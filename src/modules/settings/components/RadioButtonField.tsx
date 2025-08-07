import { ReactNode } from 'react';

import { RadioGroup, Text } from '@/components';

interface RadioButtonFieldProps {
  label?: string;
  required?: boolean;
  error?: string;
  options: Array<{
    label: ReactNode;
    value: string;
  }>;
  onChange?: (value: string) => void;
  name: string;
  value?: string | boolean;
  className?: string;
  readOnly?: boolean;
  description?: string;
}

export default function RadioButtonField({
  label,
  error,
  options,
  value,
  onChange,
  name,
  className,
  readOnly,
  description,
  required = false,
}: RadioButtonFieldProps) {
  // Convert boolean to string for RadioGroup
  const stringValue = typeof value === 'boolean' ? String(value) : value;

  return (
    <div className="">
      {label && (
        <Text size="sm" className="mb-2">
          {label}
          {required && (
            <Text as="label" variant="danger" size="sm" className="ml-1">
              *
            </Text>
          )}
        </Text>
      )}
      {description && (
        <Text size="xs" variant="subtle" className="mb-2">
          {description}
        </Text>
      )}
      <RadioGroup
        name={name}
        value={stringValue as string}
        onChange={(val) => onChange?.(val)}
        options={options}
        className={`${className} space-x-26`}
        disabled={readOnly}
      />
      {error && (
        <Text variant="danger" size="xs" className="mt-2">
          {error}
        </Text>
      )}
    </div>
  );
}
