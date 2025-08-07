'use client';

import { ReactNode } from 'react';

// import { Text } from '@/components/ui/Text/Text';
import { cn } from '@/utils/general/mergeClass';

type Option = {
  // label: string;
  label: ReactNode | string;
  value: string;
};

interface RadioGroupProps {
  name: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  disabled?: boolean;
}

function RadioGroup({
  options,
  value,
  onChange,
  className,
  name,
  disabled = false,
}: RadioGroupProps) {
  // return (
  //   <div className={cn('flex gap-8 mt-2', className)}>
  //     {options.map((option) => (
  //       <div key={option.value} className="flex items-center space-x-2">
  //         <input
  //           type="radio"
  //           id={`${name}-${option.value}`}
  //           name={name}
  //           value={option.value}
  //           checked={value === option.value}
  //           onChange={() => onChange(option.value)}
  //           className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
  //           disabled={disabled}
  //         />
  //         <label htmlFor={option.label}>
  //           <Text size="sm" className="cursor-pointer">
  //             {option.label}
  //           </Text>
  //         </label>
  //       </div>
  //     ))}
  //   </div>
  // );
  return (
    <div className={cn('flex gap-8 mt-2', className)}>
      {options.map((option) => (
        <label
          key={option.value}
          htmlFor={`${name}-${option.value}`}
          className="flex items-center space-x-2 cursor-pointer"
        >
          <input
            type="radio"
            id={`${name}-${option.value}`}
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
            disabled={disabled}
          />
          <div>{option.label}</div>
        </label>
      ))}
    </div>
  );
}

export { RadioGroup };
