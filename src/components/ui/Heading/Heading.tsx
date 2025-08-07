'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
type HeadingSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingTag;
  size?: HeadingSize;
}

const headingMap: Record<HeadingTag, string> = {
  h1: 'text-4xl',
  h2: 'text-3xl',
  h3: 'text-2xl',
  h4: 'text-xl',
  h5: 'text-lg',
  h6: 'text-base',
};

const sizeMap: Record<HeadingSize, string> = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-xl',
  xl: 'text-2xl',
  '2xl': 'text-3xl',
};

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ as = 'h2', size = 'md', className, ...props }, ref) => {
    const Comp: HeadingTag = as;

    return (
      <Comp
        ref={ref}
        className={cn(
          'font-semibold text-foreground',
          headingMap[as],
          sizeMap[size],
          className,
        )}
        {...props}
      />
    );
  },
);

Heading.displayName = 'Heading';

// export default Heading;
