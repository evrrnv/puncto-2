import { Dayjs } from 'dayjs';

export const formatToAWSDateTime = (date: Dayjs): string => date.toISOString();
