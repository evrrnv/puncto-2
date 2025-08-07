// components/StyledRadioGroup.tsx
'use client';

import { ReactNode } from 'react';

import { cn } from '@/utils/general/mergeClass';

type Option = {
  label: ReactNode | string;
  value: string;
  description?: string;
};

interface StyledRadioGroupProps {
  name: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  disabled?: boolean;
}

export default function StyledRadioGroup({
  options,
  value,
  onChange,
  className,
  name,
  disabled = false,
}: StyledRadioGroupProps) {
  return (
    <div className={cn('flex flex-row gap-2 ', className)}>
      {options.map((option) => {
        const isChecked = value === option.value;

        return (
          <div
            key={option.value}
            className="flex flex-col items-start justify-start "
          >
            <span className="font-semibold text-sm text-muted-foreground/70 mb-1">
              {option.description}
            </span>
            <label
              key={option.value}
              htmlFor={`${name}-${option.value}`}
              className={cn(
                'cursor-pointer border rounded-xl p-1.5 transition-all',
                isChecked
                  ? 'border-green-700 bg-green-700/15'
                  : 'border-green-700/30 bg-green-700/5',
                disabled && 'opacity-60 pointer-events-none',
              )}
            >
              <div className="flex items-center gap-2 ">
                <input
                  type="radio"
                  id={`${name}-${option.value}`}
                  name={name}
                  value={option.value}
                  checked={isChecked}
                  onChange={() => onChange(option.value)}
                  className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500 "
                  disabled={disabled}
                />
                <div className="w-full">{option.label}</div>
              </div>
            </label>
          </div>
        );
      })}
    </div>
  );
}
