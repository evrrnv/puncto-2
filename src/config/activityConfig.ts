import * as Icons from '@/assets/icons';

// Activity Type Mappings
export const activityTypeMappings: Record<
  string,
  { text: string; icon: React.FC<React.SVGProps<SVGSVGElement>> }
> = {
  work: {
    text: 'Arbeit',
    icon: Icons.SuitcaseWork,
  },
  setup: {
    text: 'Rüstzeit',
    icon: Icons.ShirtSetup,
  },
  ride: {
    text: 'Fahrtzeit',
    icon: Icons.CarRide,
  },
  break: {
    text: 'Pause',
    icon: Icons.CupBreak,
  },
  test: {
    text: 'Test',
    icon: Icons.ActivityDefault,
  },
  default: {
    text: 'Aktivität',
    icon: Icons.ActivityDefault,
  },
};

// Helper Function: Get Activity Details by Type
export const getActivityTypeDetails = (
  type: string,
): { text: string; icon: React.FC<React.SVGProps<SVGSVGElement>> } => {
  return activityTypeMappings[type] || activityTypeMappings.default;
};

// Helper Function: Get Billable Text
export const getBillableText = (billable: boolean): string =>
  billable ? 'Bezahlt' : 'Unbezahlt';
