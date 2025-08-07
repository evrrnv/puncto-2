'use client';

import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/utils/general/mergeClass';

const chipVariants = cva(
  'inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold transition-colors focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        outline: 'text-foreground',
        success:
          'border-[hsl(var(--chip-success-border))] bg-[hsl(var(--chip-success-bg))] text-[hsl(var(--chip-success-text))]',
        warning:
          'border-[hsl(var(--chip-warning-border))] bg-[hsl(var(--chip-warning-bg))] text-[hsl(var(--chip-warning-text))]',
        error:
          'border-[hsl(var(--chip-error-border))] bg-[hsl(var(--chip-error-bg))] text-[hsl(var(--chip-error-text))]',
        info: 'border-[hsl(var(--chip-info-border))] bg-[hsl(var(--chip-info-bg))] text-[hsl(var(--chip-info-text))]',
        gray: 'border-[hsl(var(--chip-gray-border))] bg-[hsl(var(--chip-gray-bg))] text-[hsl(var(--chip-gray-text))]',
      },
    },
    defaultVariants: {
      variant: 'outline',
    },
  },
);

export interface ChipProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof chipVariants> {}

function Chip({ className, variant, ...props }: ChipProps) {
  return (
    <div className={cn(chipVariants({ variant }), className)} {...props} />
  );
}

export { Chip, chipVariants };
