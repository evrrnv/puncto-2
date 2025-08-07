import dayjs, { Dayjs } from 'dayjs';

export const isSameDayAsToday = (date: Dayjs | string) =>
  dayjs(date).isSame(dayjs(), 'day');
