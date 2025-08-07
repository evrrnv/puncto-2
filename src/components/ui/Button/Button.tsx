'use client';

import * as React from 'react';

import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/utils/general/mergeClass';

const buttonVariants = cva(
  'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-button-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'border border-button-default-split-border bg-button-default text-button-default-foreground hover:bg-button-default-hover shadow-md',
        outline:
          'border border-button-outline-border bg-transparent text-button-outline-foreground hover:bg-button-outline-hover',
        destructive:
          'bg-button-destructive text-button-destructive-foreground hover:bg-button-destructive-hover',
        link: 'text-button-link underline-offset-4 hover:underline hover:text-button-link-hover',
        ghost:
          'bg-button-ghost text-button-ghost-foreground hover:bg-button-ghost-hover',

        ghostIcon:
          'hover:bg-muted hover:text-foreground h-7 w-7 -ml-1 p-0 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
        today:
          'border border-[hsl(var(--first))]/20 bg-[hsl(var(--second))]/60 text-[hsl(var(--first))]/90 hover:bg-[hsl(var(--second))]/80',
        'outline-primary':
          'border border-button-default text-button-default hover:bg-button-default-hover/10',
        expandedRowIcon:
          'p-0 rounded-md transition hover:scale-105 hover:text-accent-foreground text-muted-foreground [&_svg]:pointer-events-none',
      },
      size: {
        default: 'h-10 px-4 py-2 rounded-md text-sm',
        sm: 'h-9 px-3 rounded-md text-sm',
        lg: 'h-11 px-8 rounded-md text-base',
        icon: 'h-10 w-10 rounded-md',
        none: 'p-0 h-auto text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'default',
      size = 'default',
      asChild = false,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size }),
          'whitespace-nowrap',
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';

export { Button, buttonVariants };
