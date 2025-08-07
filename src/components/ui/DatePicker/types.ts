import { ReactNode } from 'react';

import { TextFieldProps } from '@mui/material';

export interface DatePickerProps {
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  label?: ReactNode;
  format?: string;
  minDate?: Date;
  maxDate?: Date;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: ReactNode;
  placeholder?: string;
  onBlur?: TextFieldProps['onBlur'];
  onFocus?: TextFieldProps['onFocus'];
  className?: string;
  inputProps?: Partial<TextFieldProps>;
  disablePast?: boolean;
  disableFuture?: boolean;
  readOnly?: boolean;
  disableOpenPicker?: boolean;
  slotProps?: Record<string, unknown>;
}
