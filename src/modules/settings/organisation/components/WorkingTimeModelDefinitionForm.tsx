'use client';

import { useParams } from 'next/navigation';

import { useAppData } from '@/hooks';
import { WorkingTimeModelTable } from '@/modules/workingTimeModel/components/WorkingTimeModelTable';

import { BaseForm } from '../../components/BaseForm';

interface WorkingTimeModelDefinitionFormProps {
  showSaveButton?: boolean;
}

export default function WorkingTimeModelDefinitionForm({}: WorkingTimeModelDefinitionFormProps) {
  const { workingTimeModelData } = useAppData();
  const slug = useParams();

  const key = Object.keys(slug).find((key) => key === 'workingTimeModelId');
  const workingTimeModelId = key ? slug[key] : '';

  const workingTimeModel = workingTimeModelData.find(
    (model) => model.id === workingTimeModelId,
  );

  if (!workingTimeModel) return null;

  return (
    <BaseForm
      title="Arbeitszeitmodell"
      description="Definieren Sie ein Arbeitszeitmodell für Ihre Organisation. Wählen Sie zunächst den Typ des Modells aus und definieren Sie anschließend die täglichen Tätigkeiten und Arbeitszeiten oder Arbeitsstunden."
    >
      <div className="mb-8 space-y-4 w-2/3">
        <WorkingTimeModelTable />
      </div>
    </BaseForm>
  );
}
