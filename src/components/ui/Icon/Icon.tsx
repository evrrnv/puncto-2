'use client';

import React from 'react';

import Image from 'next/image';

import { cn } from '@/lib/utils';

type FlipDirection = 'horizontal' | 'vertical' | 'both';

type IconProps = {
  src: string | React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  size?: number | string;
  color?: string;
  strokeWidth?: number;
  fill?: string;
  flip?: FlipDirection;
  rotate?: number;
  animation?: 'spin' | 'bounce' | 'pulse';
  className?: string;
  onClick?: () => void;
};

export const Icon: React.FC<IconProps> = ({
  src,
  size = 16,
  color = 'currentColor',
  strokeWidth = 2,
  fill = 'none',
  flip,
  rotate = 0,
  animation,
  className,
  onClick,
}) => {
  const flipClass = {
    horizontal: 'scale-x-[-1]',
    vertical: 'scale-y-[-1]',
    both: 'scale-x-[-1] scale-y-[-1]',
  };

  const animationClass = {
    spin: 'animate-spin',
    bounce: 'animate-bounce',
    pulse: 'animate-pulse',
  };

  const transformClasses = cn(
    flip ? flipClass[flip] : '',
    animation ? animationClass[animation] : '',
  );

  const commonStyles = {
    transform: rotate ? `rotate(${rotate}deg)` : undefined,
  };

  if (typeof src === 'string') {
    let imgWidth: number | undefined;
    let imgHeight: number | undefined;
    let imgSizes: string | undefined;

    if (typeof size === 'number') {
      imgWidth = size;
      imgHeight = size;
      imgSizes = `${size}px`;
    } else {
      return (
        <span
          className={cn('inline-block relative', transformClasses, className)}
          style={{ ...commonStyles, width: size, height: size }}
          onClick={onClick}
        >
          <Image
            src={src}
            alt="icon"
            fill
            className="object-contain"
            sizes={
              typeof size === 'string' && size.endsWith('px') ? size : '100vw'
            }
            priority
          />
        </span>
      );
    }

    return (
      <Image
        src={src}
        alt="icon"
        width={imgWidth}
        height={imgHeight}
        sizes={imgSizes}
        className={cn('inline-block', transformClasses, className)}
        style={commonStyles}
        onClick={onClick}
        priority
      />
    );
  }

  const SvgIcon = src;

  return (
    <SvgIcon
      stroke={color}
      strokeWidth={strokeWidth}
      fill={fill}
      className={cn('inline-block', transformClasses, className)}
      style={commonStyles}
      onClick={onClick}
    />
  );
};
