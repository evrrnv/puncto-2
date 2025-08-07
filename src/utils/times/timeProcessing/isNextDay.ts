import dayjs, { Dayjs } from 'dayjs';

export const isNextDay = (start: Dayjs | string, end: Dayjs | string) => {
  return dayjs(end)?.isAfter(dayjs(start), 'day');
};
