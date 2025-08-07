'use client';

import { FC } from 'react';

import { Text , textVariants } from '@/components';
import { TextLabelProps } from '@/modules/timesheet/types';

import type { VariantProps } from 'class-variance-authority';

type TextVariantProps = VariantProps<typeof textVariants>;

const SingleDoubleRowText: FC<TextLabelProps> = ({
  text = [],
  textClasses,
}) => {
  const defaultProps: TextVariantProps[] = [
    { weight: 'semibold', variant: 'default', size: 'sm' },
    { weight: 'normal', variant: 'muted', size: 'xs' },
  ];

  return (
    <div className="flex flex-col gap-0 leading-none">
      {text.map((line, index) => {
        const customClass = textClasses?.[index];

        return (
          <Text
            key={index}
            className={customClass}
            {...(!customClass ? defaultProps[index] || {} : {})}
          >
            {line}
          </Text>
        );
      })}
    </div>
  );
};

export default SingleDoubleRowText;
