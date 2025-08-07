import { FC, Fragment, useState } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';
import dayjs, { Dayjs } from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter'; // ES 2015
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore'; // ES 2015
import { nanoid } from 'nanoid';

import { Chip, CustomTimeField, StyledRadioGroup } from '@/components';
// import { useAppData } from '@/hooks';
import FormattedTime from '@/modules/timesheet/components/FormattedTime';
import { useWorkingTimeModel } from '@/modules/timesheet/hooks/useWorkingTimeModel';
import {
  WorkingTimeModelDayActivityEntry,
  WorkingTimeModelDayType,
} from '@/modules/timesheet/types';
import { ActivityEntryType } from '@/types';
import { cn } from '@/utils';

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

type RecordedTimeActivityEntryCellProps = {
  activityEntry: Row<WorkingTimeModelDayActivityEntry>;
};

export type TimeType = 'startTime' | 'endTime' | 'duration';

const RecordedTimeActivityEntryCell: FC<RecordedTimeActivityEntryCellProps> = ({
  activityEntry,
}) => {
  const {
    requestedActivityDuration,
    requestedActivityClockEndTime,
    requestedActivityClockStartTime,
    workingTimeModelType,
  } = activityEntry.original;

  const dayEntryRow = activityEntry.getParentRow() as
    | Row<WorkingTimeModelDayType>
    | undefined;

  const dayEntryId = dayEntryRow?.original.weekday;

  const activityEntryId = activityEntry.original.id;
  const [startTime, setStartTime] = useState<Dayjs | null>(
    requestedActivityClockStartTime
      ? dayjs(requestedActivityClockStartTime, 'HH:mm:ss.SSS')
      : null,
  );
  const [endTime, setEndTime] = useState<Dayjs | null>(
    requestedActivityClockEndTime
      ? dayjs(requestedActivityClockEndTime, 'HH:mm:ss.SSS')
      : null,
  );
  const [mode, setMode] = useState<'duration' | 'fromUntil'>(
    workingTimeModelType === 'flexible' ? 'duration' : 'fromUntil',
  );
  const generatedId = nanoid();

  const {
    updateWorkingTimeModelDefinitionActivityEntryData,
    readOnlyWorkingTimeModelDefinition,
  } = useWorkingTimeModel();

  // Currently not used, but shall be probably used after aws/backend refactoring
  // const { userData } = useAppData();
  // const isAdmin = userData[0]?.isAdmin;

  const [duration, setDuration] = useState<Dayjs | null>(
    requestedActivityDuration
      ? dayjs(requestedActivityDuration, 'HH:mm:ss.SSS')
      : null,
  );

  const isEndTimeNextDay =
    requestedActivityClockStartTime && requestedActivityClockEndTime
      ? dayjs(requestedActivityClockEndTime, 'hh:mm:ss.SSS').isSameOrBefore(
          dayjs(requestedActivityClockStartTime, 'hh:mm:ss.SSS'),
        )
      : true;

// Removed the debug console.log statement.

// (Removed the commented-out block for improved readability)
  const updateEntryDuration = (updatedDuration: Dayjs | null) => {
    const updatedActivityEntryData: WorkingTimeModelDayActivityEntry = {
      ...activityEntry.original,
      requestedActivityDuration: updatedDuration
        ? updatedDuration.format('HH:mm:ss.SSS')
        : '',
      workingTimeModelType: 'flexible',
    };

    updateWorkingTimeModelDefinitionActivityEntryData({
      dayEntryId: dayEntryId ?? '',
      activityEntryId,
      newData: updatedActivityEntryData as unknown as ActivityEntryType,
    });
  };

  const durationTimeChangeHandler = (insertedTime: Dayjs | null) => {
    if (!insertedTime || !insertedTime.isValid()) return;
    setDuration(insertedTime);
    updateEntryDuration(insertedTime);
  };

  const timeChangeHandler = (type: TimeType, value: Dayjs | null) => {
    if (!value || !value.isValid()) return;

    if (type === 'startTime') {
      // setStartTime(value);

      const updatedActivityEntryData: WorkingTimeModelDayActivityEntry = {
        ...activityEntry.original,
        requestedActivityClockStartTime: value
          ? value.format('HH:mm:ss.SSS')
          : '',
        workingTimeModelType: 'fixed',
      };

      updateWorkingTimeModelDefinitionActivityEntryData({
        dayEntryId: dayEntryId ?? '',
        activityEntryId,
        newData: updatedActivityEntryData as unknown as ActivityEntryType,
      });
    } else if (type === 'endTime') {
      // setEndTime(value);
      const updatedActivityEntryData: WorkingTimeModelDayActivityEntry = {
        ...activityEntry.original,
        requestedActivityClockEndTime: value
          ? value.format('HH:mm:ss.SSS')
          : '',
        workingTimeModelType: 'fixed',
      };

      updateWorkingTimeModelDefinitionActivityEntryData({
        dayEntryId: dayEntryId ?? '',
        activityEntryId,
        newData: updatedActivityEntryData as unknown as ActivityEntryType,
      });
    }
  };

  const updateModeAndType = (mode: 'duration' | 'fromUntil') => {
    setMode(mode);

    const updatedActivityEntryData: WorkingTimeModelDayActivityEntry = {
      ...activityEntry.original,
      workingTimeModelType: mode === 'duration' ? 'flexible' : 'fixed',
    };

    updateWorkingTimeModelDefinitionActivityEntryData({
      dayEntryId: dayEntryId ?? '',
      activityEntryId,
      newData: updatedActivityEntryData as unknown as ActivityEntryType,
    });
  };

  const timeClearHandler = (type: TimeType) => {
    if (type === 'startTime') {
      setStartTime(null);
    } else if (type === 'endTime') {
      setEndTime(null);
    } else if (type === 'duration') {
      setDuration(null);
    }
  };

  const radioButtonOptions = [
    {
      label: (
        <div className="flex flex-col gap-1">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center">
            <CustomTimeField
              value={startTime}
              onChange={(value) =>
                value
                  ? timeChangeHandler('startTime', value)
                  : timeClearHandler('startTime')
              }
              onFocus={() => updateModeAndType('fromUntil')}
              unfocused={mode !== 'fromUntil'}
            />
            <span className="px-2">-</span>
            <CustomTimeField
              value={endTime}
              onChange={(value) =>
                value
                  ? timeChangeHandler('endTime', value)
                  : timeClearHandler('endTime')
              }
              onFocus={() => updateModeAndType('fromUntil')}
              unfocused={mode !== 'fromUntil'}
            />
          </div>
        </div>
      ),
      value: 'fromUntil',
      description: 'Uhrzeit (Beginn - Ende)',
    },
    {
      label: (
        <div className="flex flex-col gap-1">
          <CustomTimeField
            value={duration}
            onChange={(value) =>
              value
                ? durationTimeChangeHandler(value)
                : timeClearHandler('duration')
            }
            onFocus={() => updateModeAndType('duration')}
            unfocused={mode !== 'duration'}
          />
        </div>
      ),
      value: 'duration',
      description: 'Dauer',
    },
  ];

  const requestedGrossTimeDurationObject =
    duration !== null
      ? dayjs.duration(duration.diff(dayjs().startOf('day')))
      : dayjs.duration(0);

  const requestedActivityClockStartTimeOrDuration =
    mode === 'fromUntil' ? (
      `${startTime?.format('HH:mm')} - ${endTime?.format('HH:mm')}`
    ) : mode === 'duration' ? (
      <FormattedTime
        durationObjectToFormat={requestedGrossTimeDurationObject}
        color="gray"
      />
    ) : (
      ''
    );

  return (
    <Fragment>
      <div className="flex flex-row items-center">
        {readOnlyWorkingTimeModelDefinition ? (
          <>{requestedActivityClockStartTimeOrDuration}</>
        ) : (
          <StyledRadioGroup
            name={`activityEntryRequiredTimeMode-${generatedId}`}
            className="mt-0"
            options={radioButtonOptions}
            value={mode}
            onChange={(selected) =>
              updateModeAndType(selected as 'duration' | 'fromUntil')
            }
          />
        )}

        {mode === 'fromUntil' && isEndTimeNextDay && (
          // This is a workaround (with the mt-6) to align the +1d chip with the radio buttons
          <div
            className={cn(
              'flex items-center pl-2',
              !readOnlyWorkingTimeModelDefinition && 'mt-6',
            )}
          >
            <Chip variant="gray">+1d</Chip>
          </div>
        )}
      </div>
    </Fragment>
  );
};

const RecordedTimeActivityEntry: ColumnDef<WorkingTimeModelDayActivityEntry> = {
  accessorKey: 'recordedTimeActivityEntry',
  id: 'recordedActivityClockTime',
  cell: ({ row }) => <RecordedTimeActivityEntryCell activityEntry={row} />,
};

export default RecordedTimeActivityEntry;
