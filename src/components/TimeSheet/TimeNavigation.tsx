'use client';

import React, { FC } from 'react';

import dayjs from 'dayjs';

import { Button, SplitButton } from '@/components';
import { ListViewType } from '@/components/TimeSheet/types';
import { useAppData } from '@/hooks';
import { useTimeSheetTable } from '@/modules/timesheet/hooks/useTimeSheetTable';
import { SelectOption } from '@/types';
import {
  generateMonthDateListForPeriod,
  generateWeekDateListForPeriod,
} from '@/utils';
import formatToCalendarMonthButtonText from '@/utils/times/timeFormatting/formatToCalendarMonthButtonText';
import formatToCalendarWeekButtonText from '@/utils/times/timeFormatting/formatToCalendarWeekButtonText';

const TimeNavigation: FC = () => {
  const { effectiveWorkingContractConditionsData } = useAppData();

  // Get employment start date from working contract conditions
  const employmentDate =
    effectiveWorkingContractConditionsData?.[0]?.startDate || '';

  const {
    listView,
    setListView,
    selectedMonth,
    setSelectedMonth,
    selectedWeek,
    setSelectedWeek,
  }: {
    listView: ListViewType;
    setListView: (value: ListViewType) => void;
    selectedMonth: SelectOption;
    setSelectedMonth: (value: SelectOption) => void;
    selectedWeek: SelectOption;
    setSelectedWeek: (value: SelectOption) => void;
  } = useTimeSheetTable();

  const normalizedStartDate = employmentDate || dayjs().toISOString();

  // Generate month list from a specific start date
  const dropdownOptionsMonth: SelectOption[] = generateMonthDateListForPeriod(
    normalizedStartDate,
    3,
  ).map((option) => {
    return {
      value: option.id,
      label: dayjs(option.date).format('MMMM - YYYY'),
    };
  });

  // Generate month list from a specific start date
  const dropdownOptionsWeek: SelectOption[] = generateWeekDateListForPeriod(
    normalizedStartDate,
    3,
  ).map((option) => {
    const year = dayjs(option.date).year();
    const week = dayjs(option.date).isoWeek();

    return { value: option.id, label: `Kalenderwoche ${week} - ${year}` };
  });

  const today = `Heute - ${dayjs().format('DD. MMMM YYYY')}`;

  return (
    <div className="flex w-full justify-end gap-2">
      {/* BUTTON TODAY */}
      <Button
        onClick={() => {
          setListView('today');
        }}
        variant={listView === 'today' ? 'default' : 'outline'}
      >
        {today}
      </Button>

      {/* SPLIT BUTTON WEEK */}
      <SplitButton
        customStyle={listView === 'week' ? 'default' : 'outline'}
        selectedOption={selectedWeek}
        options={dropdownOptionsWeek}
        onChange={(option) => {
          setSelectedWeek(option);
          setListView('week');
        }}
        highlightedOption={{
          value: dayjs().startOf('isoWeek').format('YYYY-MM-DD'),
          label: formatToCalendarWeekButtonText(),
        }}
      />

      {/* SPLIT BUTTON MONTH */}
      <SplitButton
        customStyle={listView === 'month' ? 'default' : 'outline'}
        selectedOption={selectedMonth}
        options={dropdownOptionsMonth}
        onChange={(option) => {
          setSelectedMonth(option);
          setListView('month');
        }}
        highlightedOption={{
          value: dayjs().format('YYYY-MM'),
          label: formatToCalendarMonthButtonText(),
        }}
      />
    </div>
  );
};

export default TimeNavigation;
