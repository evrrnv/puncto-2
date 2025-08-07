import dayjs from 'dayjs';

// Helper function to get an array of valid timestamps from an array, with a key to access the timestamp
export const getValidTimes = (isoDateTimes: (string | null)[]) =>
  isoDateTimes
    .filter((time): time is string => time !== null)
    .map((time) => dayjs(time))
    .filter((date) => date.isValid());
