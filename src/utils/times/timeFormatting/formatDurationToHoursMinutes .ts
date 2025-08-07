import { Duration } from 'dayjs/plugin/duration';

export function formatDurationToHoursMinutes(duration: Duration) {
  const hours = Math.floor(Math.abs(duration.asHours()));
  const minutes = Math.abs(duration.minutes());

  const formattedMinutes = String(minutes).padStart(2, '0');

  const sign = duration.asMilliseconds() < 0 ? '-' : '';

  // Return formatted duration
  return `${sign}${hours}h ${formattedMinutes}m`;
}
