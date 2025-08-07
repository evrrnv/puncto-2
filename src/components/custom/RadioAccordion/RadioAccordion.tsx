'use client';

import { useState } from 'react';

import * as Icons from '@/assets/icons';
import { Switch, Chip } from '@/components/ui';
// import { Text } from '@/components/ui/Text/Text';
import { useWorkingTimeModel } from '@/modules/timesheet/hooks/useWorkingTimeModel';
import { cn } from '@/utils/general/mergeClass';

import ElementWithTooltip from '../ElementWithTooltip';

export interface RowItem {
  id: string;
  content: {
    name: string;
    // type: 'flexible' | 'fix';
    assignedEmployees: React.ReactNode;
    status: boolean;
  };
  expandedContent: React.ReactNode;
}

interface RadioAccordionProps {
  name?: string;
  options: RowItem[];
  value: string | null;
  onChange: (value: string) => void;
  headerItems?: string[];
  className?: string;
  disabled?: boolean;
}

export default function RadioAccordion({
  name,
  options,
  value,
  onChange,
  headerItems = ['Auswahl', 'Name', 'Mitarbeiter', 'Status', 'Aktion'],
  className,
  disabled = false,
}: RadioAccordionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const { initialWorkingTimeModelArray, setWorkingTimeModelDefinition } =
    useWorkingTimeModel();

  const { setReadOnlyWorkingTimeModelDefinition } = useWorkingTimeModel();

  // const handleExpandToggle = (id: string) => {
  //   setExpandedId(expandedId === id ? null : id);
  // };

  const handleExpandToggle = (id: string) => {
    const newExpandedId = id === expandedId ? null : id;
    setExpandedId(newExpandedId);

    setReadOnlyWorkingTimeModelDefinition(!!newExpandedId);

    if (newExpandedId) {
      const model = initialWorkingTimeModelArray.find(
        (item) => item.id === newExpandedId,
      );
      if (model) setWorkingTimeModelDefinition(model);
    } else {
      // Maybe clear it if needed:
      // setWorkingTimeModelDefinition(undefined);
    }
  };

  return (
    <>
      {/* HEADER */}
      <div
        className={cn(
          'grid grid-cols-[80px_minmax(180px,2fr)_minmax(130px,2fr)_1fr_80px] items-center border-b border-border bg-table-header-bg text-table-header-fg text-sm font-semibold rounded-lg overflow-hidden mb-2',
          className,
        )}
      >
        {headerItems.map((header, index) => (
          <div key={index} className="py-3 px-3 text-left">
            {header}
          </div>
        ))}
      </div>

      {/* ROWS */}
      <div className={cn('w-full space-y-2 text-sm', className)}>
        {options.map((item) => {
          const isSelected = value === item.id;
          const isExpanded = expandedId === item.id;

          const strokeColor = isExpanded
            ? 'hsl(var(--icon-stroke))'
            : 'hsl(var(--icon-stroke))';

          const fillColor = isExpanded
            ? 'hsl(var(--icon-fill))'
            : 'hsl(var(--icon-fill))';

          return (
            <div
              key={item.id}
              className={cn(
                'border border-gray-200 rounded-lg overflow-hidden',
                isSelected
                  ? 'bg-[hsl(var(--table-expanded-bg))] hover:bg-[hsl(var(--table-expanded-hover-bg))]'
                  : 'bg-background hover:bg-muted/10',
                disabled && ' cursor-not-allowed',
                disabled &&
                  isSelected &&
                  'bg-[hsl(var(--table-expanded-bg))]/70 hover:bg-[hsl(var(--table-expanded-bg))]/70',
              )}
            >
              <div className="grid grid-cols-[80px_minmax(180px,2fr)_minmax(130px,2fr)_1fr_80px] items-center">
                {/* Radio */}
                <div className="py-4 px-3 flex items-center">
                  <input
                    type="radio"
                    id={`${item.content.name}-${item.id}`}
                    name={name}
                    value={item.id}
                    checked={isSelected}
                    onChange={() => onChange(item.id)}
                    className={cn(
                      'w-4 h-4 text-primary focus:ring-primary cursor-pointer',
                      disabled && 'cursor-not-allowed',
                    )}
                    disabled={disabled}
                  />
                </div>

                {/* Name */}
                <div className="py-4 px-3 font-semibold">
                  <label
                    htmlFor={`${item.content.name}-${item.id}`}
                    className={cn(
                      disabled
                        ? 'cursor-not-allowed opacity-70'
                        : 'hover:underline cursor-pointer',
                    )}
                  >
                    {item.content.name}
                  </label>
                </div>

                {/* Type */}
                {/* <div className={cn('py-4 px-3', disabled && 'opacity-70')}>
                  <Text size="sm">
                    {item.content.name === 'flexible' ? 'Flexibel' : 'Fix'}
                  </Text>
                </div> */}

                {/* Employees */}
                <div className={cn('py-4 px-3', disabled && 'opacity-70')}>
                  {item.content.assignedEmployees}
                </div>

                {/* Status */}
                <div className="py-2 px-3">
                  <div className="flex items-center space-x-2 w-[100px]">
                    <Switch
                      checked={item.content.status}
                      disabled
                      className="cursor-pointer"
                    />
                    <Chip
                      variant={item.content.status ? 'success' : 'error'}
                      className="opacity-70 cursor-not-allowed"
                    >
                      {item.content.status ? 'Aktiv' : 'Archiviert'}
                    </Chip>
                  </div>
                </div>

                {/* Expand */}
                <div className="px-3 flex items-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExpandToggle(item.id);
                    }}
                    className="rounded-full hover:bg-muted/20 transition-colors cursor-pointer"
                    aria-label="Details ein-/ausklappen"
                  >
                    <ElementWithTooltip tooltipText="Arbeitszeitmodell anzeigen">
                      {isExpanded ? (
                        <Icons.EyeOpen
                          className="w-6 h-6"
                          strokecolor={strokeColor}
                          fillcolor={fillColor}
                        />
                      ) : (
                        <Icons.EyeClosed
                          className="w-6 h-6"
                          strokecolor={strokeColor}
                          fillcolor={fillColor}
                        />
                      )}
                    </ElementWithTooltip>
                  </button>
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="border-t border-gray-200 bg-gray-50">
                  {item.expandedContent}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
