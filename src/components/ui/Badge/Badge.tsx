'use client';

import * as React from 'react';

import { cn } from '@/utils/general/mergeClass';

type BadgePosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

type BadgeVariant =
  | 'default'
  | 'primary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'outline';

export interface BadgeProps {
  children: React.ReactNode;
  content?: number | string;
  max?: number;
  variant?: BadgeVariant;
  position?: BadgePosition;
  invisible?: boolean;
  showDot?: boolean;
  className?: string;
}

export const Badge = ({
  children,
  content,
  max,
  variant = 'default',
  position = 'top-right',
  invisible = false,
  showDot = false,
  className,
}: BadgeProps) => {
  const resolvedContent = React.useMemo(() => {
    if (showDot) return null;
    if (
      typeof content === 'number' &&
      typeof max === 'number' &&
      content > max
    ) {
      return `${max}+`;
    }
    return content;
  }, [content, max, showDot]);

  const isSingleChar =
    typeof resolvedContent === 'string' && resolvedContent.length === 1;

  const badgeBase = cn(
    'absolute z-10 text-xs font-medium flex items-center justify-center',
    // shape logic
    showDot
      ? 'w-2 h-2 p-0 rounded-full'
      : isSingleChar
        ? 'w-5 h-5 rounded-full'
        : 'min-w-[1.25rem] h-5 px-2 rounded-xl',
    // variant logic
    variant === 'primary' && 'bg-primary text-primary-foreground',
    variant === 'destructive' && 'bg-destructive text-white',
    variant === 'success' && 'bg-green-600 text-white',
    variant === 'warning' && 'bg-yellow-500 text-black',
    variant === 'outline' &&
      'border border-border bg-background text-foreground',
    variant === 'default' && 'bg-gray-500 text-white',
    // positioning logic
    position === 'top-right' &&
      'top-0 right-0 translate-x-1/2 -translate-y-1/2',
    position === 'top-left' && 'top-0 left-0 -translate-x-1/2 -translate-y-1/2',
    position === 'bottom-right' &&
      'bottom-0 right-0 translate-x-1/2 translate-y-1/2',
    position === 'bottom-left' &&
      'bottom-0 left-0 -translate-x-1/2 translate-y-1/2',
    invisible && 'hidden',
    className,
  );

  return (
    <div className="relative inline-flex">
      {children}
      {!invisible && <span className={badgeBase}>{resolvedContent}</span>}
    </div>
  );
};

export default Badge;
