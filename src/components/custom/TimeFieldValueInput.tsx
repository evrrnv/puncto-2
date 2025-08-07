'use client';

import { FC, useState } from 'react';

import { Dayjs } from 'dayjs';

import { TimeType } from '@/modules/timesheet/columns/columnDefinition/RecordedClockTimeTableActivityEntry';

import CustomTimeField from './CustomTimeField';

type TimeFieldValueInputProps = {
  timeType: TimeType;
  initialTimes: Dayjs | null;
  onChange: (type: 'startTime' | 'endTime', newValue: Dayjs | null) => void;
  onClear: (type: 'startTime' | 'endTime') => void;
};

const TimeFieldValueInput: FC<TimeFieldValueInputProps> = ({
  timeType,
  initialTimes,
  onChange,
  onClear,
}) => {
  const [value, setValue] = useState<Dayjs | null>(initialTimes);

  const handleTimeChange = (newValue: Dayjs | null) => {
    if (!newValue || !newValue.isValid()) {
      handleClear();
    } else {
      onChange(timeType, newValue);
      setValue(newValue);
    }
  };

  const handleClear = () => {
    onClear(timeType);
    setValue(null);
  };

  const focus = !value ? timeType === 'startTime' : false;

  return (
    <CustomTimeField
      value={value}
      onChange={handleTimeChange}
      autoFocus={focus}
    />
  );
};

export default TimeFieldValueInput;
