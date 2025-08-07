'use client';

import { FC, useState, useRef, useEffect } from 'react';

import ArrowSelect from '@/assets/icons/ArrowSelect';
import { Button, Popover, PopoverTrigger, PopoverContent } from '@/components';
import { cn } from '@/lib/utils';
import { SelectOption } from '@/types';

import type { ButtonVariant } from '@/components';

type SplitButtonProps = {
  customStyle: ButtonVariant;

  selectedOption: SelectOption;
  highlightedOption: SelectOption;
  options: SelectOption[];
  onChange: (option: SelectOption) => void;
};

const SplitButton: FC<SplitButtonProps> = ({
  customStyle,
  selectedOption,
  highlightedOption,
  options,
  onChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLButtonElement | null>(null);

  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      const timeout = setTimeout(() => {
        if (selectedRef.current) {
          selectedRef.current.scrollIntoView({
            block: 'center',
            behavior: 'smooth',
          });
        }
      }, 0);

      return () => clearTimeout(timeout);
    }
  }, [open]);

  const handleSelect = (option: SelectOption) => {
    onChange(option);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="inline-flex">
      <Button
        variant={customStyle}
        onClick={() => handleSelect(selectedOption)}
        className="border border-r-0 rounded-r-none"
      >
        {selectedOption.label}
      </Button>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant={customStyle}
            className="border rounded-l-none px-2"
            aria-label="Toggle options"
          >
            <ArrowSelect
              stroke={customStyle === 'default' ? '#ffffff' : '#464646'}
            />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          align="end"
          side="bottom"
          className="p-0 min-w-[var(--trigger-width)] max-w-screen-sm  overflow-auto"
          style={{
            minWidth: containerRef.current?.offsetWidth,
            maxHeight: '240px',
          }}
        >
          <div className="max-h-60 text-sm">
            {options.map((option) => (
              <button
                key={option.value}
                ref={option.value === selectedOption.value ? selectedRef : null}
                onClick={() => handleSelect(option)}
                className={cn(
                  'w-full text-left px-4 py-2 hover:bg-primary/10 cursor-pointer',
                  option.value === selectedOption.value && 'bg-primary/10',
                  option.value === highlightedOption.value &&
                    'bg-primary/15 text-secondary-foreground',
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export { SplitButton };
