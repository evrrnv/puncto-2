import dayjs from 'dayjs';
import isTodayPlugin from 'dayjs/plugin/isToday';
dayjs.extend(isTodayPlugin);

// Check if a date is today
export const isToday = (date: string): boolean => dayjs(date).isToday();
