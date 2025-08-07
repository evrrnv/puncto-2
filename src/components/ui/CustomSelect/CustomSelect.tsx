'use client';

import React, { useEffect, useState } from 'react';

import { useTheme } from '@mui/material';
import { CheckIcon, ChevronDownIcon, XIcon } from 'lucide-react';
import ReactSelect, { components } from 'react-select';

import { Text } from '@/components';
import { SelectOption, CustomSelectProps } from '@/types';

import type { Theme } from '@mui/material/styles';
import type {
  ClearIndicatorProps,
  DropdownIndicatorProps,
  MultiValueProps,
  OptionProps,
  SingleValueProps,
  StylesConfig,
} from 'react-select';


const CustomOption = (props: OptionProps<SelectOption, boolean>) => (
  <components.Option {...props}>
    <div className="flex items-center gap-2">
      {props.isSelected && (
        <CheckIcon size={16} className="text-green-700 flex-shrink-0" />
      )}
      {props.data.icon && (
        <span className="flex-shrink-0">{props.data.icon}</span>
      )}
      <Text size="sm">{props.label}</Text>
    </div>
  </components.Option>
);

const CustomSingleValue = (props: SingleValueProps<SelectOption, boolean>) => (
  <components.SingleValue {...props}>
    <div className="flex items-center gap-2">
      {props.data.icon && (
        <span className="flex-shrink-0">{props.data.icon}</span>
      )}
      <Text size="sm">{props.data.label}</Text>
    </div>
  </components.SingleValue>
);

const CustomMultiValue = (props: MultiValueProps<SelectOption, boolean>) => (
  <components.MultiValue {...props}>
    <div className="flex items-center gap-1">
      {props.data.icon && (
        <span className="flex-shrink-0">{props.data.icon}</span>
      )}
      <Text size="sm">{props.data.label}</Text>
    </div>
  </components.MultiValue>
);

const DropdownIndicator = (
  props: DropdownIndicatorProps<SelectOption, boolean>,
) => (
  <components.DropdownIndicator {...props}>
    <ChevronDownIcon
      size={18}
      className={`transition-transform duration-200 ${props.selectProps.menuIsOpen ? 'rotate-180' : ''}`}
    />
  </components.DropdownIndicator>
);

const ClearIndicator = (props: ClearIndicatorProps<SelectOption, boolean>) => (
  <components.ClearIndicator {...props}>
    <XIcon size={16} />
  </components.ClearIndicator>
);

const createCustomStyles = (
  theme: Theme,
  error?: string,
  fullWidth?: boolean,
): StylesConfig<SelectOption, boolean> => ({
  control: (base, state) => ({
    ...base,
    backgroundColor: state.isDisabled
      ? '#f2f2f2'
      : theme.palette.background.paper,
    borderColor: error
      ? theme.palette.error.main
      : state.isFocused
        ? theme.palette.primary.dark
        : theme.palette.divider,
    color: state.isDisabled ? '#999999' : theme.palette.text.primary,
    borderRadius: theme.shape.borderRadius,
    boxShadow: 'none',
    minHeight: '2.5rem',
    width: fullWidth ? '100%' : 'auto',
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
    cursor: state.isDisabled ? 'not-allowed' : 'pointer',
    '&:hover': {
      borderColor: error
        ? theme.palette.error.main
        : state.isDisabled
          ? '#ccc'
          : theme.palette.primary.light,
    },
  }),

  menu: (base) => ({
    ...base,
    borderRadius: theme.shape.borderRadius,
    boxShadow: theme.shadows[4],
    zIndex: 10,
  }),

  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected
      ? theme.palette.success.light
      : state.isFocused
        ? theme.palette.success.light + '66'
        : theme.palette.background.paper,
    color: theme.palette.text.primary,
    padding: '8px 12px',
    cursor: 'pointer',
    '&:active': {
      backgroundColor: theme.palette.success.light + '99',
    },
  }),

  singleValue: (base, state) => ({
    ...base,
    color: state.selectProps.isDisabled
      ? '#999999'
      : theme.palette.text.primary,
    opacity: state.selectProps.isDisabled ? 0.5 : 1,
  }),

  multiValue: (base) => ({
    ...base,
    backgroundColor: theme.palette.success.light,
    borderRadius: '0.25rem',
  }),

  multiValueLabel: (base) => ({
    ...base,
    color: theme.palette.primary.dark,
    fontSize: '0.875rem',
  }),

  multiValueRemove: (base) => ({
    ...base,
    color: theme.palette.primary.dark,
    ':hover': {
      backgroundColor: theme.palette.success.main + '33',
      color: theme.palette.primary.main,
    },
  }),

  indicatorSeparator: () => ({ display: 'none' }),

  dropdownIndicator: (base, state) => ({
    ...base,
    padding: '0 8px',
    color: state.isDisabled ? '#999999' : theme.palette.text.secondary,
    cursor: state.isDisabled ? 'not-allowed' : 'pointer',
  }),

  clearIndicator: (base) => ({
    ...base,
    padding: '0 8px',
    color: theme.palette.text.secondary,
    ':hover': {
      color: theme.palette.error.main,
    },
  }),

  placeholder: (base, state) => ({
    ...base,
    color: state.isDisabled ? '#999999' : theme.palette.text.secondary,
  }),

  valueContainer: (base) => ({
    ...base,
    padding: '2px 8px',
  }),
});

const StopPropagationWrapper = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <div
    onMouseDown={(e) => e.stopPropagation()}
    onClick={(e) => e.stopPropagation()}
  >
    {children}
  </div>
);

const CustomSelect = ({
  label,
  error,
  fullWidth = false,
  wrapperClassName = '',
  inputId,
  ariaLabel,
  ...props
}: CustomSelectProps) => {
  const theme = useTheme();
  const styles = createCustomStyles(theme, error, fullWidth);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className={`${fullWidth ? 'w-full' : 'w-auto'} ${wrapperClassName}`}>
        {label && (
          <Text as="label" size="sm" weight="medium" className="block mb-1">
            {label}
          </Text>
        )}
        <div className="h-10 bg-gray-100 rounded animate-pulse" />
      </div>
    );
  }

  return (
    <div className={`${fullWidth ? 'w-full' : 'w-auto'} ${wrapperClassName}`}>
      {label && (
        <Text
          as="label"
          htmlFor={inputId}
          size="sm"
          weight="medium"
          className="block mb-1"
        >
          {label}
        </Text>
      )}
      <StopPropagationWrapper>
        <ReactSelect
          {...props}
          inputId={inputId}
          instanceId={inputId}
          menuPortalTarget={document.body}
          components={{
            Option: CustomOption,
            SingleValue: CustomSingleValue,
            MultiValue: CustomMultiValue,
            DropdownIndicator,
            ClearIndicator,
            ...props.components,
          }}
          noOptionsMessage={() => 'No options available'}
          styles={{
            ...styles,
            menuPortal: (base) => ({
              ...base,
              zIndex: 9999,
            }),
          }}
          classNamePrefix="react-select"
          aria-label={ariaLabel}
        />
      </StopPropagationWrapper>
      {error && (
        <Text variant="danger" size="sm" className="mt-1">
          {error}
        </Text>
      )}
    </div>
  );
};

export { CustomSelect };
