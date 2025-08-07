import { Dayjs } from 'dayjs';

export const formatToAWSDate = (date: Dayjs): string =>
  date.format('YYYY-MM-DD');
