import { forwardRef, cloneElement, isValidElement, ReactElement } from 'react';

import { cn } from '@/lib/utils';

interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, onClick, disabled = false, className, ...props }, ref) => {
    const processedIcon = isValidElement(icon)
      ? cloneElement(
          icon as ReactElement<{
            strokecolor?: string;
            fillcolor?: string;
            className?: string;
          }>,
          {
            strokecolor: disabled
              ? 'hsl(var(--disabled-stroke))'
              : (icon.props as { strokecolor?: string }).strokecolor ||
                'hsl(var(--first))',
            fillcolor: disabled
              ? 'hsl(var(--disabled-fill))'
              : (icon.props as { fillcolor?: string }).fillcolor ||
                'hsl(var(--second))',
            className: cn(
              'w-6 h-6 transition-colors duration-300',
              disabled ? 'opacity-50' : '',
              (icon.props as { className?: string }).className,
            ),
          },
        )
      : icon;

    return (
      <button
        type="button"
        ref={ref}
        disabled={disabled}
        onClick={(e) => {
          e.stopPropagation();
          if (disabled) return;
          onClick?.(e);
        }}
        className={cn(
          'flex items-center justify-center p-2 rounded',
          'transition-all duration-300 ease-in-out',
          disabled
            ? 'cursor-not-allowed'
            : 'hover:scale-110 text-first cursor-pointer',
          className,
        )}
        {...props}
      >
        {processedIcon}
      </button>
    );
  },
);

IconButton.displayName = 'IconButton';
