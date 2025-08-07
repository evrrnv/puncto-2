import * as React from 'react';

import { cn } from '@/utils/general/mergeClass';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'destructive';
  height?: string;
}

export const Progress = ({
  value,
  max = 100,
  variant = 'primary',
  height = '0.75rem',
  className,
  ...props
}: ProgressProps) => {
  const percentage = Math.min(100, (value / max) * 100);

  const colorVariants: Record<string, string> = {
    default: 'bg-gray-300',
    primary: 'bg-primary',
    success: 'bg-green-500',
    warning: 'bg-yellow-400',
    destructive: 'bg-red-500',
  };

  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn(
        'relative w-full overflow-hidden rounded-full bg-muted progress-container',
        className,
      )}
      style={{ height }}
      {...props}
    >
      <div
        className={cn(
          'transition-all duration-300 ease-in-out shrink-0 grow-0 basis-auto',
          colorVariants[variant],
        )}
        style={{ width: `${percentage}%`, height }}
      />
    </div>
  );
};

export default Progress;
