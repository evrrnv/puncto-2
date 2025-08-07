import { Dayjs } from 'dayjs';

export const mergeFullDateTimeWithHourAndMinute = (
  fullDateTime: Dayjs,
  HourAndMinute: Dayjs,
) => {
  const mergedDateTime = fullDateTime
    .set('hour', HourAndMinute.hour())
    .set('minute', HourAndMinute.minute());
  return mergedDateTime;
};
