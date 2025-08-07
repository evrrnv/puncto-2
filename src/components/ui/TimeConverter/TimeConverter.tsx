'use client';

import * as React from 'react';

import { Clock } from 'lucide-react';

import { Input } from '@/components';
import { cn } from '@/utils/general/mergeClass';

export interface TimeConverterProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const TimeConverter = React.forwardRef<
  HTMLInputElement,
  TimeConverterProps
>(
  (
    {
      className,
      label,
      error,
      placeholder,
      value,
      onChange,
      defaultValue,
      ...props
    },
    ref,
  ) => {
    const [, setIsFocused] = React.useState(false);
    const [internalValue, setInternalValue] = React.useState(
      () => (value as string) ?? (defaultValue as string) ?? '',
    );
    const [formattedTime, setFormattedTime] = React.useState('');
    const id = React.useId();
    const isControlled = value !== undefined;
    const currentValue = isControlled ? (value as string) : internalValue;


    React.useEffect(() => {
      if (currentValue === '') {
        setFormattedTime('');
        return;
      }

      const numericValue = Number.parseFloat(currentValue);
      if (isNaN(numericValue)) {
        setFormattedTime('Invalid input');
        return;
      }

      let hours = Math.floor(numericValue);
      let minutes = Math.round((numericValue - hours) * 60);

      if (minutes === 60) {
        hours += 1;
        minutes = 0;
      }

      setFormattedTime(`${hours}h ${minutes}m`);
    }, [currentValue]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      if (val === '' || /^\d*\.?\d*$/.test(val)) {
        if (!isControlled) {
          setInternalValue(val);
        }
        onChange?.(e);
      }
    };

    return (
      <div className="relative flex items-center align-middle">
        <Input
          id={id}
          ref={ref}
          type="text"
          value={currentValue}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={handleChange}
          label={label}
          error={error}
          placeholder={placeholder}
          {...props}
          className={cn('pr-24', className)}
        />

        <div
          className={cn(
            'absolute right-3 flex items-center gap-1 text-xs',
            error ? 'text-destructive' : 'text-muted-foreground',
          )}
        >
          <Clock className="h-4 w-4" />
          <span className="font-mono tracking-tight">
            {formattedTime || '0h 0m'}
          </span>
        </div>
      </div>
    );
  },
);

TimeConverter.displayName = 'TimeConverter';
