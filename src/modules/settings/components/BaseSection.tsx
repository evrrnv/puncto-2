import { ReactNode } from 'react';

import { Heading, Text } from '@/components';

type BaseSectionProps = {
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
};

export function BaseSection({
  title,
  description,
  children,
  className,
}: BaseSectionProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <div className="mb-8">
        <Heading
          as="h1"
          size="lg"
          className="text-2xl font-normal text-first mb-4"
        >
          {title}
        </Heading>
        <Text size="sm" variant="subtle">
          {description}
        </Text>
      </div>
      {children}
    </div>
  );
}
