import dayjs from 'dayjs';

export default function formatToCalendarWeekButtonText() {
  return `Kalenderwoche ${dayjs().startOf('isoWeek').isoWeek()} - ${dayjs().year()}`;
}
