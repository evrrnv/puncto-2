'use client';

import { Text } from '@/components';
import RadioAccordion from '@/components/custom/RadioAccordion/RadioAccordion';

export interface RowItem {
  id: string;
  content: {
    name: string;
    // type: 'flexible' | 'fix';
    assignedEmployees: React.ReactNode;
    status: boolean;
  };
  expandedContent: React.ReactNode;
}

interface RadioAccordionFieldProps {
  label?: string;
  error?: string;
  name: string;
  description?: string;
  options: RowItem[];
  value?: string | boolean;
  onChange: (value: string) => void;
  headerItems?: string[];
  className?: string;
  readOnly?: boolean;
}

export default function RadioAccordionField({
  label,
  error,
  name,
  description,
  options,
  value,
  onChange,
  headerItems = ['Auswahl', 'Name', 'Mitarbeiter', 'Status', 'Aktion'],
  className,
  readOnly = false,
}: RadioAccordionFieldProps) {
  const stringValue = typeof value === 'boolean' ? String(value) : value;

  return (
    <>
      <div className="mb-6">
        {label && (
          <Text size="sm" className="mb-2">
            {label}
          </Text>
        )}
        {description && (
          <Text size="sm" variant="subtle" className="mb-2 ">
            {description}
          </Text>
        )}
        <RadioAccordion
          name={name}
          options={options}
          value={stringValue as string}
          onChange={onChange}
          headerItems={headerItems}
          className={className}
          disabled={readOnly}
        />
        {error && (
          <Text variant="danger" size="sm" className="mt-2">
            {error}
          </Text>
        )}
      </div>
    </>
  );
}
