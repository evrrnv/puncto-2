import dayjs from 'dayjs';

export function convertNumberToDate({ number }: { number: number }): Date {
  return dayjs().startOf('week').add(number, 'day').startOf('day').toDate();
}
