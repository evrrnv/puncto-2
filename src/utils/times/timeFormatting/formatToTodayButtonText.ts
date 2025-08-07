import dayjs from 'dayjs';

export function formatToTodayButtonText() {
  return `Heute - ${dayjs().format()}`;
}
