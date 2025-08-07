import dayjs from 'dayjs';
import minMax from 'dayjs/plugin/minMax';

dayjs.extend(minMax);

// Helper function to get min and max times from an array of timestamps
export const getMinMaxTimes = (times: dayjs.Dayjs[]) => ({
  minTime: times.length ? dayjs.min(times) : null,
  maxTime: times.length ? dayjs.max(times) : null,
});
