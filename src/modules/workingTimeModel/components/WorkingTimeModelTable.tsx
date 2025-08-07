'use client';

import { Fragment, useEffect } from 'react';

import { Cell, Column, Row, Table, flexRender } from '@tanstack/react-table';

import { PlusAdd } from '@/assets/icons';
import { Skeleton, IconTextLabel, DataTable } from '@/components';
import { activityTypeMappings, getBillableText } from '@/config/activityConfig';
import { useAppData } from '@/hooks';
import { useWorkingTimeModel } from '@/modules/timesheet/hooks/useWorkingTimeModel';
import { WorkingTimeModelDayActivityEntry } from '@/modules/timesheet/types';
import { cn } from '@/utils/general/mergeClass';

export interface WorkingTimeModelTableProps {
  getAllFormValues?: () => Record<string, unknown>;
}

export const WorkingTimeModelTable = ({
  getAllFormValues,
}: WorkingTimeModelTableProps) => {
  const { setFormValues } = useWorkingTimeModel();

  useEffect(() => {
    if (getAllFormValues) {
      setFormValues(getAllFormValues());
    }
  }, [getAllFormValues, setFormValues]);

  return <WorkingTimeModelTableContent />;
};

const WorkingTimeModelTableContent = () => {
  const {
    workingTimeModelDefinitionTable,
    addWorkingTimeModelDefinitionActivityEntry,
    ActivityEntryColumns,
    isLoading,
    readOnlyWorkingTimeModelDefinition,
  } = useWorkingTimeModel();

  const {
    userData,
    organisationData,
    activityTypes: activityTypesArray,
  } = useAppData();

  const isAdmin = userData?.[0]?.isAdmin;

  const { activityTypesId } = organisationData;
  const { activityTypes: activityList = [] } =
    activityTypesArray.find((at) => at.id === activityTypesId) || {};

  if (!workingTimeModelDefinitionTable) return <div>Loading...</div>;

  return (
    <DataTable
      table={workingTimeModelDefinitionTable}
      isLoading={isLoading}
      getColumnMinWidth={(column, index) =>
        index === workingTimeModelDefinitionTable.getAllColumns().length - 1
          ? '200px'
          : 'auto'
      }
      getRowProps={(row) => {
        const isExpanded = row.getIsExpanded();
        return {
          onClick: () => row.toggleExpanded(),
          'data-state': row.getIsSelected() ? 'selected' : undefined,
          className: cn(
            'border-b border-gray-100 transition-colors hover:bg-muted/50 cursor-pointer',
            isExpanded &&
              !readOnlyWorkingTimeModelDefinition &&
              'ring-1 ring-inset ring-primary/30 shadow-[inset_6px_0_0_0_hsl(var(--table-expanded-accent))] ',
            readOnlyWorkingTimeModelDefinition
              ? 'bg-[hsl(var(--table-expanded-bg))]/50 hover:bg-[hsl(var(--table-expanded-hover-bg))]/50'
              : 'bg-[hsl(var(--table-expanded-bg))] hover:bg-[hsl(var(--table-expanded-hover-bg))]',
          ),
        };
      }}
      getCellProps={(cell) => {
        const index = cell.column.getIndex();
        return {
          className: cn(
            'py-2 px-3 align-middle border-b border-muted',
            index === 0 && 'py-0',
            index === 1 && 'py-1',
            index === 1 && 'pr-0',
          ),
        };
      }}
      renderExpandedRow={(row) => (
        <Fragment>
          {row.subRows.map((activityEntry, subIndex) => (
            <tr
              key={`${row.id}-activityEntry-${subIndex}`}
              className={cn(
                'border border-[hsl(var(--table-expanded-border))]/60 ',
                readOnlyWorkingTimeModelDefinition
                  ? 'bg-[hsl(var(--table-expanded-bg))]/20'
                  : 'bg-[hsl(var(--table-expanded-bg))]/40',
              )}
            >
              {ActivityEntryColumns ? (
                ActivityEntryColumns.map((activityEntryColumn, index) => {
                  const isMergedColumn = index === 0;
                  // const colSpan = isMergedColumn ? 2 : 1;
                  const colSpan = isMergedColumn ? 1 : 1;
                  const isLastColumn =
                    index === ActivityEntryColumns.length - 1;

                  return (
                    <td
                      key={`${activityEntry.id}-${activityEntryColumn.id}-${index}`}
                      colSpan={colSpan}
                      className="py-3 px-3 align-middle"
                    >
                      <div
                        className={cn(
                          'w-full',
                          isLastColumn ? 'flex justify-end items-center' : '',
                          readOnlyWorkingTimeModelDefinition
                            ? 'justify-start'
                            : '',
                        )}
                      >
                        {flexRender(activityEntryColumn.cell, {
                          // @ts-expect-error - Complex type casting for activity entry cell rendering
                          getValue: () => activityEntry.original,
                          row: activityEntry as unknown as Row<WorkingTimeModelDayActivityEntry>,
                          column:
                            activityEntryColumn as Column<WorkingTimeModelDayActivityEntry>,
                          table:
                            workingTimeModelDefinitionTable as unknown as Table<WorkingTimeModelDayActivityEntry>,
                          cell: activityEntry.getVisibleCells()[
                            index
                          ] as unknown as Cell<
                            WorkingTimeModelDayActivityEntry,
                            unknown
                          >,
                          renderValue: () => {
                            throw new Error('Function not implemented.');
                          },
                        })}
                      </div>
                    </td>
                  );
                })
              ) : (
                <td colSpan={99}>No activityEntry columns available</td>
              )}
            </tr>
          ))}

          {isAdmin && !readOnlyWorkingTimeModelDefinition && (
            <tr key={`${row.id}-activityEntry-action`}>
              <td
                colSpan={(ActivityEntryColumns?.length || 0) + 1}
                className="p-0"
              >
                <div className="m-3 px-4 py-3 rounded-md bg-[hsl(var(--table-expanded-muted-bg))] border border-[hsl(var(--table-expanded-border)/40%)] shadow-sm">
                  <div className="flex justify-center space-x-2">
                    <div className="flex flex-row items-center gap-x-6 mx-3">
                      {activityList.map((type, index) => {
                        const activityDetails =
                          activityTypeMappings[type.type] ||
                          activityTypeMappings.default;
                        return (
                          <div
                            key={index + type.type}
                            className="transition-transform duration-200 ease-in-out hover:-translate-y-0.5 cursor-pointer"
                          >
                            <div
                              className="flex items-center justify-center gap-x-2 px-2 py-1 rounded-md transition"
                              onClick={(e) => {
                                e.stopPropagation();
                                addWorkingTimeModelDefinitionActivityEntry({
                                  dayEntryId: row.original.weekday || '',
                                  activityId: type.id,
                                });
                              }}
                            >
                              <PlusAdd
                                className="h-4 w-4"
                                strokecolor="hsl(var(--icon-expanded-stroke))"
                              />
                              <IconTextLabel
                                iconData={{
                                  icon: activityDetails.icon,
                                  iconClasses: {
                                    strokeColor:
                                      'hsl(var(--icon-expanded-stroke))',
                                    fillColor: 'hsl(var(--icon-expanded-fill))',
                                  },
                                }}
                                textData={{
                                  text: [
                                    activityDetails.text,
                                    getBillableText(type.billable),
                                  ],
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </td>
            </tr>
          )}
        </Fragment>
      )}
      renderSkeleton={() => (
        <>
          {Array.from({ length: 7 }).map((_, rowIndex) => (
            <tr
              key={`skeleton-row-${rowIndex}`}
              className="border-b border-gray-100"
            >
              {workingTimeModelDefinitionTable
                .getAllColumns()
                .map((col, colIndex) => (
                  <td
                    key={`skeleton-cell-${rowIndex}-${colIndex}`}
                    className="p-5 align-middle"
                  >
                    <Skeleton className="h-8 w-full rounded-md animate-pulse bg-muted" />
                  </td>
                ))}
            </tr>
          ))}
        </>
      )}
      renderEmpty={() => (
        <tr>
          <td
            colSpan={workingTimeModelDefinitionTable.getAllColumns().length}
            className="text-center p-4"
          >
            No data available
          </td>
        </tr>
      )}
      renderFooter={() => (
        <>
          {workingTimeModelDefinitionTable
            .getFooterGroups()
            .map((footerGroup) => (
              <tr key={footerGroup.id} className="text-left">
                {footerGroup.headers.map((header) => (
                  <td key={header.id} className="py-2 px-3 align-middle">
                    {flexRender(
                      header.column.columnDef.footer,
                      header.getContext(),
                    )}
                  </td>
                ))}
              </tr>
            ))}
        </>
      )}
    />
  );
};
