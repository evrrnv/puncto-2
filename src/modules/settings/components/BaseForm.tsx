import { ReactNode } from 'react';

import { Heading, Text } from '@/components';

type BaseFormProps = {
  title: string;
  description: string;
  children: ReactNode;
  onSubmit?: (e: React.FormEvent) => void;
  className?: string;
};

export function BaseForm({
  title,
  description,
  children,
  onSubmit,
  className,
}: BaseFormProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <div className="mb-8 w-full md:w-2/3">
        <Heading as="h2" size="2xl" className="mb-4">
          {title}
        </Heading>
        <Text size="sm" variant="subtle">
          {description}
        </Text>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit?.(e);
        }}
      >
        {children}
      </form>
    </div>
  );
}
