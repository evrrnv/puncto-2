import { Dayjs } from 'dayjs';

export const formatToAWSTime = (date: Dayjs): string =>
  date.format('HH:mm:ss.sss');
