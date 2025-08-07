import dayjs from 'dayjs';

export default function formatToCalendarMonthButtonText() {
  return dayjs().format('MMMM - YYYY');
}
