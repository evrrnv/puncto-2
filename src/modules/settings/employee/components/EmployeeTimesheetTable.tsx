import { useParams } from 'next/navigation';

import { TimeSheetTable } from '@/modules/timesheet/components/TimeSheetTable';

import { BaseForm } from '../../components/BaseForm';

export default function EmployeeTimesheetTable() {
  const params = useParams();
  const employeeId = params.employeeId as string;

  if (!employeeId) return null;

  return (
    <>
      <BaseForm
        title="Stundenzettel"
        description="Verwalten Sie den Stundenzettel Ihres Mitarbeiters."
      >
        <TimeSheetTable userId={employeeId} />
      </BaseForm>
    </>
  );
}
