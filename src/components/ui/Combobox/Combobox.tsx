'use client';

import * as React from 'react';

import * as PopoverPrimitive from '@radix-ui/react-popover';
import { Check, ChevronsUpDown, Plus } from 'lucide-react';

import {
  Button,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components';
import { cn } from '@/utils/general/mergeClass';

type Option = {
  label: string;
  value: string;
};

interface ComboboxProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  emptyText?: string;
  className?: string;
  searchMin?: number;
}

export function Combobox({
  options,
  value,
  onChange,
  placeholder = 'Select option...',
  emptyText = 'No results found.',
  className,
  // searchMin = 5,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const shouldFocusRef = React.useRef(false);

  const selectedLabel = (options ?? []).find(
    (option) => option.value === value,
  )?.label;

  React.useLayoutEffect(() => {
    if (shouldFocusRef.current && inputRef.current) {
      requestAnimationFrame(() => {
        inputRef.current?.focus();
        shouldFocusRef.current = false;
      });
    }
  }, [open]);

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn('w-[200px] font-normal justify-between', className)}
        >
          {selectedLabel ?? placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverPrimitive.Trigger>

      <PopoverPrimitive.Content
        side="bottom"
        align="start"
        avoidCollisions={false}
        className={cn(
          'z-50 w-[200px] p-1',
          'mt-1',
          'rounded-md border border-border bg-white shadow-md',
          'pointer-events-auto [&_*]:pointer-events-auto',
        )}
      >
        <Command>
          <CommandInput
            ref={inputRef}
            placeholder="Search..."
            className="h-9"
          />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                const isAddTask = option.value === 'add-task';

                return (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    onSelect={(currentValue) => {
                      onChange(currentValue === value ? '' : currentValue);
                      setOpen(false);
                    }}
                    className={cn(
                      'cursor-pointer px-2 py-1.5 text-sm rounded-sm whitespace-nowrap',
                      value === option.value && !isAddTask && 'bg-muted',
                      'hover:bg-muted hover:text-foreground',
                      isAddTask &&
                        'text-muted-foreground italic border-t border-muted mt-1 pt-1 font-medium',
                    )}
                  >
                    {isAddTask ? (
                      <>
                        <Plus className="h-4 w-4" />
                        {option.label}
                      </>
                    ) : (
                      <>
                        {option.label}
                        <Check
                          className={cn(
                            'ml-auto h-4 w-4',
                            value === option.value
                              ? 'opacity-100'
                              : 'opacity-0',
                          )}
                        />
                      </>
                    )}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Root>
  );
}
