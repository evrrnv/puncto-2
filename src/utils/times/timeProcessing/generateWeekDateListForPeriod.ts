import dayjs from 'dayjs';
import isoWeek from 'dayjs/plugin/isoWeek';

dayjs.extend(isoWeek);

// This function generates a list of weeks starting from a given date
export const generateWeekDateListForPeriod = (
  startDate: string,
  monthsCount: number,
) => {
  // Start from the first day of the week
  const start = dayjs(startDate).startOf('isoWeek');

  // End 3 months in the future
  const end = dayjs().add(monthsCount, 'month').endOf('isoWeek');
  const weeks = [];

  let current = start;

  while (current.isBefore(end) || current.isSame(end, 'isoWeek')) {
    weeks.push({
      id: current.format('YYYY-MM-DD'),
      date: current,
    });

    current = current.add(1, 'week');
  }
  return weeks;
};
