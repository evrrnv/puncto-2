'use client';

import { forwardRef, TextareaHTMLAttributes, useId, useState } from 'react';

import { cn } from '@/utils/general/mergeClass';

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  fixedHeight?: boolean;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      error,
      placeholder,
      value,
      defaultValue,
      onChange,
      id: providedId,
      fixedHeight = false,
      rows,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const id = providedId ?? generatedId;

    const [focused, setFocused] = useState(false);
    const [currentValue, setCurrentValue] = useState(
      value?.toString() ?? defaultValue?.toString() ?? '',
    );

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCurrentValue(e.target.value);
      onChange?.(e);
    };

    const hasContent = currentValue !== '' || !!placeholder;
    const floatLabel = Boolean(label) && (focused || hasContent);

    return (
      <div className="relative">
        <textarea
          id={id}
          ref={ref}
          rows={rows}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-label={label}
          className={cn(
            'block w-full rounded-md border bg-background px-3 py-2 text-sm',
            'border-input text-foreground placeholder:text-muted-foreground',
            'transition-all duration-200 outline-none ring-offset-background',
            'focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary',
            fixedHeight ? 'h-10' : rows ? '' : 'min-h-[120px]',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error &&
              'border-button-destructive focus-visible:ring-button-destructive',
            className,
          )}
          {...props}
        />

        {label && (
          <label
            htmlFor={id}
            className={cn(
              'absolute left-3 transition-all duration-200 pointer-events-none text-muted-foreground bg-background',
              floatLabel ? '-top-2.5 text-xs px-1' : 'top-2 text-sm',
              focused && !error && 'text-primary',
              error && 'text-button-destructive',
            )}
          >
            {label}
          </label>
        )}

        {error && (
          <p className="mt-1 text-xs text-button-destructive">{error}</p>
        )}
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';

export { Textarea };
