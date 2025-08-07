'use client';

import { useStore } from '@tanstack/react-form';

import { CustomSelect, Text } from '@/components';

import { useFieldContext } from '../hooks/form-context';

interface SelectFieldProps {
  label: string;
  required?: boolean;
  options: { label: string; value: string }[];
  className?: string;
  placeholder?: string;
  readOnly?: boolean;
  description?: string;
  fullWidth?: boolean;
  closeMenuOnSelect?: boolean;
  isMulti?: boolean;
}

export default function SelectField({
  label,
  options,
  className,
  placeholder,
  readOnly,
  description,
  required = false,
  ...props
}: SelectFieldProps) {
  const field = useFieldContext<string | string[]>();
  const errors = useStore(field.store, (state) => state.meta.errors);

  const {
    isMulti = false,
    fullWidth = false,
    closeMenuOnSelect = true,
  } = props;

  const selectedOption = isMulti
    ? options.filter((opt) =>
        Array.isArray(field.state.value)
          ? field.state.value.includes(opt.value)
          : false,
      )
    : (options.find((opt) => opt.value === field.state.value) ?? null);

  return (
    <div>
      <Text size="sm" className="mb-1">
        {label}
        {required && (
          <Text as="label" variant="danger" size="sm" className="ml-1">
            *
          </Text>
        )}
      </Text>
      {description && (
        <Text size="xs" variant="subtle" className="mb-2">
          {description}
        </Text>
      )}
      <CustomSelect
        value={selectedOption}
        onChange={(selected) => {
          let safeValue;
          if (isMulti) {
            safeValue = Array.isArray(selected)
              ? selected.map((opt) => opt.value)
              : [];
          } else {
            safeValue = selected ? (selected as { value: string }).value : '';
          }
          field.handleChange(safeValue);
        }}
        options={options}
        placeholder={placeholder || 'Wählen...'}
        isDisabled={readOnly}
        className={className}
        error={errors[0]}
        fullWidth={fullWidth}
        isMulti={isMulti}
        closeMenuOnSelect={closeMenuOnSelect}
      />
      {errors.map((error: string, index: number) => (
        <Text
          key={`${error}-${index}`}
          variant="danger"
          size="xs"
          className="mt-2"
        >
          {error}
        </Text>
      ))}
    </div>
  );
}
