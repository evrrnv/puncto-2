'use client';

import * as React from 'react';

import { cn } from '@/utils/general/mergeClass';

import { Text } from '../Text/Text';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  required?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, type, label, error, placeholder, value, required, ...props },
    ref,
  ) => {
    const [isFocused, setIsFocused] = React.useState(false);
    const id = React.useId();

    const shouldFloat = isFocused || !!value || !!placeholder;

    return (
      <div className="relative">
        <input
          type={type}
          id={id}
          value={value}
          placeholder={placeholder}
          ref={ref}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          {...props}
          className={cn(
            'flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm',
            'border-input text-foreground placeholder:text-muted-foreground',
            'transition-all duration-200 outline-none ring-offset-background',
            'focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error &&
              'border-button-destructive hover:border-button-destructive focus-visible:ring-button-destructive',
            className,
          )}
        />

        {label && (
          <label
            htmlFor={id}
            className={cn(
              'absolute left-3 transition-all duration-200 pointer-events-none text-muted-foreground bg-background',
              shouldFloat ? '-top-2.5 text-xs px-1' : 'top-2.5 text-sm',
              isFocused && !error && 'text-primary',
              error && 'text-button-destructive',
            )}
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        {error && (
          <Text
            variant="danger"
            size="xs"
            as="span"
            className="mt-1 block absolute"
          >
            {error}
          </Text>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
