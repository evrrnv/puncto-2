import dayjs from 'dayjs';

// Check if a date is a weekend
export function isWeekend(date: string): boolean {
  const day = dayjs(date).day();
  return day === 0 || day === 6; // 0 = Sunday, 6 = Saturday
}
