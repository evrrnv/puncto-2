import { useStore } from '@tanstack/react-form';

import { Text } from '@/components';
import { TimeConverter } from '@/components/ui/TimeConverter/TimeConverter';
import { cn } from '@/utils';

import { useFieldContext } from '../hooks/form-context';


interface TimeConverterFieldProps {
  label?: string;
  required?: boolean;
  readOnly?: boolean;
  className?: string;
  description?: string;
}

export default function TimeConverterField({
  label,
  readOnly,
  className,
  description,
  required = false,
}: TimeConverterFieldProps) {
  const field = useFieldContext<string>();
  const errors = useStore(field.store, (state) => state.meta.errors);

  return (
    <div className="space-y-1">
      {label && (
        <div className="flex items-center">
          <Text size="sm" className="mb-1">
            {label}
          </Text>
          {required && (
            <Text as="span" variant="danger" size="sm" className="ml-1">
              *
            </Text>
          )}
        </div>
      )}

      {description && (
        <Text size="xs" variant="subtle" className="mb-1">
          {description}
        </Text>
      )}

      <TimeConverter
        value={field.state.value}
        onChange={(e) => field.handleChange(e.target.value)}
        onBlur={field.handleBlur}
        readOnly={readOnly}
        error={errors[0]}
        // label={label}
        required={required}
        className={cn(className, readOnly && 'bg-gray-100 text-gray-500')}
      />
    </div>
  );
}
