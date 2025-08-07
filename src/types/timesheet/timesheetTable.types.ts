import { ChipProps } from '@/components';

export type AWSDateTime = string;
// type AWSDate = string;
// type AWSTime = string;
// type AWSTimestamp = number;

export type SelectOption = {
  value: string;
  label: string;
  icon?: React.ReactNode;
};

export type TimeSheetType = {
  id: string;
  dayDate: AWSDateTime;
  dayType: string | null;
  recordedClockStartTime: AWSDateTime | null;
  recordedClockEndTime: AWSDateTime | null;
  requestedGrossTimeDuration: number | null;
  status: Status;
  activityEntry?: ActivityEntryType[];
};

export type ActivityEntryType = {
  id: string;
  activityId: string;
  sameActivityOrder: number | null;
  recordedActivityClockStartTime: string | null;
  recordedActivityClockEndTime: string | null;
  activityTask?: Task[];
  activityComment?: string;
  deleted?: boolean;
};

export type Task = { id: string; label: string; selected: boolean };

type Status = {
  label: string;
  variant: ChipProps['variant'];
};
