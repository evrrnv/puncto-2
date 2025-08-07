// import dayjs from 'dayjs';

// import { WorkingTimeModelDurationProps } from '../context/WorkingTimeModelContext';

// import { getActivityTypes } from './getActivityTypes';

// export const calculateWorkingTimeModelDuration = ({
//   billableType,
//   activityTypeId,
//   weekday,
//   workingTimeModel,
//   workingTimeModelType = null,
// }: WorkingTimeModelDurationProps): number => {
//   if (!workingTimeModel?.workingTimeModelDays) return 0;

//   const activityTypes = getActivityTypes(billableType);

//   const totalDuration = workingTimeModel.workingTimeModelDays
//     // .filter((d) => day == null || d.id === day)
//     .filter((d) => weekday == null || d.weekday === weekday)
//     .flatMap((d) =>
//       d.workingTimeModelDayActivityEntries
//         .filter((activity) => {
//           if (activityTypeId && activity.activityTypeId !== activityTypeId)
//             return false;

//           if (
//             activityTypes.length > 0 &&
//             !activityTypes.some((at) => at.id === activity.activityTypeId)
//           )
//             return false;

//           return true;
//         })
//         .map((activity) => {
//           const parsed = dayjs(
//             activity.requestedActivityDuration,
//             'HH:mm:ss.SSS',
//           );
//           return dayjs.duration({
//             hours: parsed.hour(),
//             minutes: parsed.minute(),
//             seconds: parsed.second(),
//             milliseconds: parsed.millisecond(),
//           });
//         }),
//     )
//     .reduce((sum, dur) => sum.add(dur), dayjs.duration(0));

//   return totalDuration.asMinutes();
// };

import dayjs from 'dayjs';

import { WorkingTimeModelDurationProps } from '../context/WorkingTimeModelContext';

import { getActivityTypes } from './getActivityTypes';

export const calculateWorkingTimeModelDuration = ({
  billableType,
  activityTypeId,
  weekday,
  workingTimeModel,
  activityEntryId,
}: WorkingTimeModelDurationProps): number => {
  if (!workingTimeModel?.workingTimeModelDays) return 0;

  const activityTypes = getActivityTypes(billableType);

  // 👉 If activityEntryId is passed, return only that activity's duration
  if (activityEntryId) {
    const activity = workingTimeModel.workingTimeModelDays
      .flatMap((day) => day.workingTimeModelDayActivityEntries)
      .find((entry) => entry.id === activityEntryId);

    if (!activity) return 0;

    let durationMs = 0;

    if (activity.workingTimeModelType === 'flexible') {
      const parsed = dayjs(activity.requestedActivityDuration, 'HH:mm:ss.SSS');
      durationMs = dayjs
        .duration({
          hours: parsed.hour(),
          minutes: parsed.minute(),
          seconds: parsed.second(),
          milliseconds: parsed.millisecond(),
        })
        .asMilliseconds();
    } else if (activity.workingTimeModelType === 'fixed') {
      const base = dayjs().startOf('day');

      const start = dayjs(
        activity.requestedActivityClockStartTime,
        'HH:mm:ss.SSS',
      );
      const end = dayjs(activity.requestedActivityClockEndTime, 'HH:mm:ss.SSS');

      const startMs = start.diff(base);
      let endMs = end.diff(base);

      // If end is before or equal to start, assume it's on the next day
      if (endMs <= startMs) {
        endMs += dayjs.duration(1, 'day').asMilliseconds();
      }

      durationMs = endMs - startMs;
    }

    return dayjs.duration(durationMs).asMinutes();
  }

  // 👉 Otherwise calculate total for filtered days/activities
  const totalDuration = workingTimeModel.workingTimeModelDays
    .filter((d) => weekday == null || d.weekday === weekday)
    .flatMap((d) =>
      d.workingTimeModelDayActivityEntries
        .filter((activity) => {
          if (activityTypeId && activity.activityTypeId !== activityTypeId)
            return false;

          if (
            activityTypes.length > 0 &&
            !activityTypes.some((at) => at.id === activity.activityTypeId)
          )
            return false;

          return true;
        })
        .map((activity) => {
          let durationMs = 0;

          if (activity.workingTimeModelType === 'flexible') {
            const parsed = dayjs(
              activity.requestedActivityDuration,
              'HH:mm:ss.SSS',
            );
            durationMs = dayjs
              .duration({
                hours: parsed.hour(),
                minutes: parsed.minute(),
                seconds: parsed.second(),
                milliseconds: parsed.millisecond(),
              })
              .asMilliseconds();
          } else if (activity.workingTimeModelType === 'fixed') {
            const base = dayjs().startOf('day');

            const start = dayjs(
              activity.requestedActivityClockStartTime,
              'HH:mm:ss.SSS',
            );
            const end = dayjs(
              activity.requestedActivityClockEndTime,
              'HH:mm:ss.SSS',
            );

            const startMs = start.diff(base);
            let endMs = end.diff(base);

            // If end is before or equal to start, assume it's on the next day
            if (endMs <= startMs) {
              endMs += dayjs.duration(1, 'day').asMilliseconds();
            }

            durationMs = endMs - startMs;
          }
          return dayjs.duration(durationMs);
        }),
    )
    .reduce((sum, dur) => sum.add(dur), dayjs.duration(0));

  return totalDuration.asMinutes();
};
