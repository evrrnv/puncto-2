import dayjs from 'dayjs';

export const generateMonthDateListForPeriod = (
  startDate: string,
  monthsCount: number,
) => {
  const start = dayjs(startDate).startOf('month');
  const end = dayjs().add(monthsCount, 'month').endOf('month');

  const months: { id: string; date: dayjs.Dayjs }[] = [];
  let current = start;

  while (current.isBefore(end) || current.isSame(end, 'month')) {
    months.push({
      id: current.format('YYYY-MM'),
      date: current,
    });

    current = current.add(1, 'month');
  }

  return months;
};
