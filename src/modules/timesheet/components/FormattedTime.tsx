import { FC } from 'react';

import { Duration } from 'dayjs/plugin/duration';

import { cn } from '@/utils';
import { formatDurationToHoursMinutes } from '@/utils/times/timeFormatting/formatDurationToHoursMinutes ';

type FormattedTimeProps = {
  durationObjectToFormat: Duration;
  color: string;
};

const FormattedTime: FC<FormattedTimeProps> = ({
  durationObjectToFormat,
  color,
}) => {
  return (
    <div
      className={cn('font-normal whitespace-nowrap', {
        'text-gray-700': color === 'gray',
        'text-green-600': color === 'green',
      })}
    >
      {formatDurationToHoursMinutes(durationObjectToFormat)}
    </div>
  );
};

export default FormattedTime;
