'use client';

import { useState } from 'react';

import { useStore } from '@tanstack/react-form';
import { Eye, EyeOff } from 'lucide-react';

import { Button, Input, Text } from '@/components';

import { useFieldContext } from '../hooks/form-context';

interface PasswordInputFieldProps {
  label: string;
  required?: boolean;
}

export default function PasswordInputField({
  label,
  required = false,
}: PasswordInputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const field = useFieldContext<string>();
  const errors = useStore(field.store, (state) => state.meta.errors);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="mb-6">
      <label>
        <Text size="sm" className="mb-2">
          {label}
          {required && (
            <Text as="label" variant="danger" size="sm" className="ml-1">
              *
            </Text>
          )}
        </Text>
        <div className="relative">
          <Input
            type={showPassword ? 'text' : 'password'}
            value={field.state.value}
            onChange={(e) => field.handleChange(e.target.value)}
            className="pr-10"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
            onClick={togglePasswordVisibility}
            tabIndex={-1}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Eye className="h-4 w-4 text-muted-foreground" />
            )}
            <span className="sr-only">
              {showPassword ? 'Hide password' : 'Show password'}
            </span>
          </Button>
        </div>
      </label>
      {errors.map((error: string) => (
        <Text key={error} variant="danger" size="sm" className="mt-2">
          {error}
        </Text>
      ))}
    </div>
  );
}
