'use client';

// import { useParams, usePathname } from 'next/navigation';

import { Button, GenericTable } from '@/components';
import { useAppData } from '@/hooks';
import { useGenericTableContext } from '@/hooks/useGenericTableContext';

import { BaseSection } from '../../components/BaseSection';
import { useAddNewTableEntry } from '../../hooks/useAddNewTableEntry';

export default function DayCategoriesTableOverview() {
  const { dayTypeTable } = useGenericTableContext();

  const { organisationData: organization } = useAppData();

  const addNewTableEntry = useAddNewTableEntry();

  if (!organization) return null;

  return (
    <div className="mb-8">
      <BaseSection
        className="mb-8 w-2/3"
        title="Tageskategorien"
        description="Tageskategorien ermöglichen die Klassifizierung einzelner Tage auf dem Stundenzettel, z. B. als 'Arbeitstag', 'Wochenende', 'Halber Arbeitstag', 'Urlaub', 'Krankschreibung' usw. Bei einer Tageskategorie wird festgelegt, ob sie zur Arbeitszeit zählt oder nicht. Dies hilft bei der korrekten Berechnung von Arbeits- und Abwesenheitszeiten. Hier können Sie Tageskategorien definieren, die für Ihre gesamte Organisation gelten. Auf der Standortebene können diese Kategorien bei Bedarf individuell ergänzt oder deaktiviert werden, um lokale Besonderheiten zu berücksichtigen."
      >
        <Button
          variant="default"
          onClick={() => {
            addNewTableEntry({ key: 'dayTypeId' });
          }}
        >
          Tageskategorie hinzufügen
        </Button>
      </BaseSection>
      <GenericTable
        table={dayTypeTable}
        // onRowClick={(row) => {
        //   if (handleRowClick) {
        //     handleRowClick({
        //       row,
        //       slug,
        //       key: 'dayTypeId',
        //       pathname,
        //     });
        //   }
        // }}
      />
    </div>
  );
}
