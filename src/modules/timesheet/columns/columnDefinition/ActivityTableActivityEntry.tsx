import { FC } from 'react';

import { ColumnDef, Row } from '@tanstack/react-table';

import { IconTextLabel } from '@/components';
import {
  getActivityTypeDetails,
  getBillableText,
} from '@/config/activityConfig';
import { useAppData } from '@/hooks';
import { ActivityEntryType } from '@/types';

type ActivityTableActivityEntryCellProps = {
  row: Row<ActivityEntryType>;
};

const ActivityTableActivityEntryCell: FC<
  ActivityTableActivityEntryCellProps
> = ({ row }) => {
  const { organisationData, activityTypes: activityTypesArray } = useAppData();
  const { activityId } = row?.original;

  if (!activityId) return null;

  // Find the activity types
  const { activityTypesId } = organisationData;
  const { activityTypes = [] } =
    activityTypesArray.find((at) => at.id === activityTypesId) || {};

  // Find the matching activity
  const activity = activityTypes.find((act) => act.id === activityId) || null;
  if (!activity) return null;

  // Extract activity details
  const { type, billable } = activity;
  const { text, icon } = getActivityTypeDetails(type);
  const billableText = getBillableText(billable);

  return (
    <IconTextLabel
      iconData={{ icon }}
      textData={{ text: [text, billableText] }}
    />
  );
};

const ActivityTableActivityEntry: ColumnDef<ActivityEntryType> = {
  accessorKey: 'activityId',
  id: 'activityId',
  header: undefined,
  cell: ({ row }) => <ActivityTableActivityEntryCell row={row} />,
};

export default ActivityTableActivityEntry;
