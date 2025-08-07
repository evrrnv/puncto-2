import { ColumnDef } from '@tanstack/react-table';
import { ChevronDown, ChevronUp } from 'lucide-react'; // or from @/components/icons if customized

import { ElementWithTooltip } from '@/components';
import { TimeSheetType } from '@/types';

const ActionTableDayEntry: ColumnDef<TimeSheetType> = {
  id: 'actionTableDayEntry',
  accessorKey: 'ActionTableDayEntry',
  header: 'Aktion',
  cell: ({ row }) => {
    const isExpanded = row.getIsExpanded();

    return (
      <div className="inline-flex justify-end items-center w-full">
        <ElementWithTooltip tooltipText="Tag ein-/ausklappen">
          {isExpanded ? (
            <ChevronUp
              className="w-6 h-6 hover:scale-110 transition-transform"
              strokeWidth={1.5}
              stroke="hsl(var(--icon-expanded-stroke))"
            />
          ) : (
            <ChevronDown
              className="w-6 h-6 hover:scale-110 transition-transform"
              strokeWidth={1.5}
              stroke="hsl(var(--icon-stroke))"
            />
          )}
        </ElementWithTooltip>
      </div>
    );
  },

  meta: {
    // Optional styling for header
  },
};

export default ActionTableDayEntry;
