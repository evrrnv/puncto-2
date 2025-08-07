import { Dayjs } from 'dayjs';

export const formatToAWSTimestamp = (date: Dayjs): number => date.unix();
