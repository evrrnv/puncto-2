import { SetStateAction } from 'react';

import dayjs, { Dayjs } from 'dayjs';
import duration, { Duration } from 'dayjs/plugin/duration';

dayjs.extend(duration);

export function getRunningTime(
  startTime: Dayjs,
  setElapsedTime: (value: SetStateAction<Duration | null>) => void,
) {
  if (!startTime) {
    setElapsedTime(null);
    return () => {};
  }

  const now = dayjs();

  let elapsedMinutes = dayjs.duration(
    now.diff(startTime, 'minutes'),
    'minutes',
  );

  function updateTime() {
    elapsedMinutes = elapsedMinutes.add(1, 'minute');
    setElapsedTime(elapsedMinutes);
  }

  updateTime();

  const interval = setInterval(updateTime, 60000);

  return () => clearInterval(interval);
}
