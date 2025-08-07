'use client';

import { FC, useMemo } from 'react';

import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimeField } from '@mui/x-date-pickers/TimeField';
import { Dayjs } from 'dayjs';

type CustomTimeFieldProps = {
  value: Dayjs | null;
  onChange: (newValue: Dayjs | null) => void;
  autoFocus?: boolean;
  disabled?: boolean;
  onFocus?: () => void;
  unfocused?: boolean;
};

const getTimeFieldStyles = ({
  disabled,
  unfocused,
}: {
  disabled: boolean;
  unfocused: boolean;
}) => ({
  width: '100%',
  bgcolor: 'hsl(var(--background))',
  borderRadius: '6px',
  boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',

  '& .MuiInputBase-root': {
    padding: '2px 0',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  },

  '& .MuiInputBase-input': {
    textAlign: 'center',
    borderRadius: '6px',
    fontSize: '0.75rem',
    padding: '0.25rem 0.4rem',
    fontFamily: 'Inter, sans-serif',
    color: 'hsl(var(--foreground))',
    lineHeight: 1.25,
    transition: 'background-color 0.2s ease, color 0.2s ease',

    '&:focus': {
      backgroundColor: 'hsl(var(--focus-light))',
    },
    '&::placeholder': {
      color: 'hsl(var(--muted-foreground))',
      opacity: 1,
    },
  },

  '& fieldset': {
    borderColor: 'hsl(var(--input))',
    borderRadius: '6px',
    transition: 'border-color 0.2s ease',
  },

  '& .MuiOutlinedInput-root': {
    '& input': {
      height: '1.8rem',
      fontSize: '0.75rem',
      padding: '0.1rem 0.4rem',
      fontWeight: 'normal',
      color: unfocused
        ? 'hsl(var(--muted-foreground) / 0.7)'
        : 'hsl(var(--foreground))',
      lineHeight: 1.25,
    },

    '&.Mui-focused fieldset': {
      borderColor: 'hsl(var(--primary))',
      borderWidth: '2px',
    },

    '&:hover fieldset': {
      borderColor: disabled ? 'hsl(var(--input))' : 'hsl(var(--primary))',
    },
  },
});

const CustomTimeField: FC<CustomTimeFieldProps> = ({
  value,
  onChange,
  disabled = false,
  autoFocus = false,
  onFocus,
  unfocused = false,
}) => {
  const timeFieldStyles = useMemo(
    () => getTimeFieldStyles({ disabled, unfocused }),
    [disabled, unfocused],
  );

  return (
    <div className="w-[65px]">
      <LocalizationProvider
        dateAdapter={AdapterDayjs}
        localeText={{
          fieldHoursPlaceholder: () => '--',
          fieldMinutesPlaceholder: () => '--',
        }}
      >
        <TimeField
          autoFocus={autoFocus}
          disabled={disabled}
          format="H:mm"
          value={value}
          ampm={false}
          onChange={onChange}
          sx={timeFieldStyles}
          onFocus={onFocus}
        />
      </LocalizationProvider>
    </div>
  );
};

export default CustomTimeField;
