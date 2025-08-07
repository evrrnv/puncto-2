import dayjs from 'dayjs';
import 'dayjs/locale/de';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import duration from 'dayjs/plugin/duration';
import isBetween from 'dayjs/plugin/isBetween';
import isoWeek from 'dayjs/plugin/isoWeek';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(isoWeek);
dayjs.extend(relativeTime);
dayjs.extend(duration);
dayjs.extend(isBetween);
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);
dayjs.extend(customParseFormat);
dayjs.locale('de');

export const getDateString = (date: string) => {
  return dayjs(date).format('DD.MM.YYYY');
};

export const getDateAndTimeInGermanFromAWSDateTimeFormat = (
  dateString: string,
) => {
  return dayjs(dateString).format('DD.MM.YYYY - HH:mm');
};

export const getDateInGermanFormat = (date: Date) => {
  return dayjs(date).format('DD.MM.YYYY');
};

export const getDateInGermanFromAWSDateTimeFormat = (dateString: string) => {
  return dayjs(dateString).format('DD.MM.YYYY');
};
