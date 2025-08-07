'use client';

import React, { useEffect, useState } from 'react';

import { TextFieldProps, useTheme } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker as MUIDatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';

import { DatePickerProps } from './types';

import type { Dayjs } from 'dayjs';

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  label = 'Select date',
  format = 'MM/DD/YYYY',
  minDate,
  maxDate,
  disabled = false,
  required = false,
  error = false,
  helperText = '',
  placeholder = '',
  onBlur,
  onFocus,
  className = '',
  inputProps = {},
  disablePast = false,
  disableFuture = false,
  readOnly = false,
  // disableOpenPicker = false,
  slotProps,
  ...props
}) => {
  const theme = useTheme();
  const [mounted, setMounted] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(
    value ? dayjs(value) : null,
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (value) {
      setSelectedDate(dayjs(value));
    } else {
      setSelectedDate(null);
    }
  }, [value]);

  const handleDateChange = (newValue: Dayjs | null) => {
    setSelectedDate(newValue);
    if (onChange) {
      onChange(newValue ? newValue.toDate() : null);
    }
  };

  const defaultTextFieldProps: Partial<TextFieldProps> = {
    fullWidth: true,
    variant: 'outlined',
    error,
    helperText,
    required,
    disabled,
    placeholder,
    onBlur,
    onFocus,
    InputProps: {
      readOnly,
      ...inputProps.InputProps,
    },
    sx: {
      '& .MuiOutlinedInput-root': {
        transition: 'all 0.2s ease-in-out',
        borderRadius: '8px',
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.primary.light,
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.primary.main,
          borderWidth: '2px',
        },
      },
      '& .MuiInputLabel-root': {
        color: theme.palette.text.secondary,
        fontSize: '0.875rem',
        '&.Mui-focused': {
          color: theme.palette.primary.main,
        },
      },
      '& .MuiInputBase-input': {
        fontFamily: '"Inter", sans-serif',
        padding: '12px 14px',
        fontSize: '0.875rem',
      },
      '& .MuiInputAdornment-root .MuiButtonBase-root': {
        color: theme.palette.text.primary,
      },
      ...inputProps.sx,
    },
    ...inputProps,
  };

  if (!mounted) return null;

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <MUIDatePicker
        label={label}
        value={selectedDate}
        onChange={handleDateChange}
        format={format}
        minDate={minDate ? dayjs(minDate) : undefined}
        maxDate={maxDate ? dayjs(maxDate) : undefined}
        disabled={disabled}
        disablePast={disablePast}
        disableFuture={disableFuture}
        readOnly={readOnly}
        className={className}
        slotProps={{
          textField: {
            ...defaultTextFieldProps,
          },
          ...slotProps,
        }}
        {...props}
      />
    </LocalizationProvider>
  );
};

export default DatePicker;
