import { Fragment } from 'react';

import { Cell, Column, Row, Table } from '@tanstack/react-table';

import { PlusAdd } from '@/assets/icons';
import { IconTextLabel, DataTable } from '@/components';
import TimeNavigation from '@/components/TimeSheet/TimeNavigation';
import { activityTypeMappings, getBillableText } from '@/config/activityConfig';
import { useAppData } from '@/hooks';
import { ActivityEntryType } from '@/types';
import { isToday } from '@/utils';
import { cn } from '@/utils/general/mergeClass';

import { useTimeSheetTable } from '../hooks/useTimeSheetTable';

interface TimeSheetTableProps {
  userId?: string;
}

export const TimeSheetTable = ({ userId }: TimeSheetTableProps) => {
  return (
    <>
      <TimeNavigation />
      <TimeSheetTableContent userId={userId} />
    </>
  );
};

const TimeSheetTableContent = ({ userId }: TimeSheetTableProps) => {
  const { isLoading, table, addTimesheetActivityEntry, ActivityEntryColumns } =
    useTimeSheetTable(userId);

  const {
    userData,
    organisationData,
    activityTypes: activityTypesArray,
  } = useAppData();
  const { activityTypesId } = organisationData;
  const { activityTypes: activityList = [] } =
    activityTypesArray.find((at) => at.id === activityTypesId) || {};

  return (
    <DataTable
      table={table}
      isLoading={isLoading}
      getColumnMinWidth={(column, index) => {
        if (index === 0) return '280px';
        if (index === 1) return '70px';
        if (index === table.getAllColumns().length - 1) return '40px';
        return column.getSize?.() + 'px' || 'auto';
      }}
      getRowProps={(row) => {
        const dayDate = (row.original as { dayDate?: string })?.dayDate;
        const isExpanded = row.getIsExpanded();
        return {
          className: cn(
            'border-b border-gray-100 transition-colors hover:bg-muted/50 cursor-pointer',
            row.getIsSelected() && 'data-[state=selected]:bg-muted',
            isExpanded &&
              'bg-[hsl(var(--table-expanded-bg))] hover:bg-[hsl(var(--table-expanded-hover-bg))] ring-1 ring-inset ring-primary/30 shadow-[inset_6px_0_0_0_hsl(45,100%,55%)]',
            dayDate && isToday(dayDate) && !isExpanded && 'bg-accent/10',
          ),
          onClick: () => row.toggleExpanded(),
        };
      }}
      getCellProps={(cell) => {
        const index = cell.column.getIndex();
        return {
          className: cn(
            'py-3 px-3 align-middle border-b border-muted',
            index === 0 && 'py-1',
            index === 1 && 'pr-0',
          ),
        };
      }}
      renderExpandedRow={(row) => (
        <Fragment>
          {/* Activity Entries */}
          {row.subRows?.map((activityEntry, subIndex) => (
            <tr
              key={`${row.id}-activityEntry-${subIndex}`}
              className="shadow-[0_0_0_1px_hsl(var(--table-expanded-border)/60%)] bg-[hsl(var(--table-expanded-bg))]/40"
            >
              {ActivityEntryColumns ? (
                ActivityEntryColumns.map((activityEntryColumn, index) => {
                  const isRecordedTimeColumn = index === 1;
                  const isLastColumn =
                    index === ActivityEntryColumns.length - 1;
                  const colSpan = isLastColumn ? 2 : 1;

                  return (
                    <td
                      key={`${activityEntry.id}-${activityEntryColumn.id}-${index}`}
                      colSpan={colSpan}
                      className={cn(
                        'py-2 px-3 align-middle',
                        isRecordedTimeColumn && 'pr-4',
                      )}
                    >
                      <div
                        className={cn(
                          'w-full',
                          isLastColumn ? 'flex justify-end items-center' : '',
                        )}
                      >
                        {activityEntryColumn.cell &&
                          typeof activityEntryColumn.cell === 'function' &&
                          activityEntryColumn.cell({
                            // @ts-expect-error - Complex type casting for activity entry cell rendering
                            getValue: () => activityEntry.original,
                            row: activityEntry as unknown as Row<ActivityEntryType>,
                            column: activityEntryColumn as unknown as Column<
                              ActivityEntryType,
                              unknown
                            >,
                            table: table as unknown as Table<ActivityEntryType>,
                            cell: activityEntry.getVisibleCells()[
                              index
                            ] as unknown as Cell<ActivityEntryType, unknown>,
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

          {/* Add Activity Row */}
          <tr key={`${row.id}-activityEntry-action`}>
            <td
              colSpan={(ActivityEntryColumns?.length || 0) + 1}
              className="p-0"
            >
              <div className="m-3 px-4 py-3 rounded-md bg-[hsl(var(--table-expanded-muted-bg))] border border-[hsl(var(--table-expanded-border)/40%)] shadow-sm">
                <div className="flex justify-center space-x-2">
                  {userData && userData.length > 0 && (
                    <div className="flex flex-row items-center gap-x-6 mx-3">
                      {activityList?.map((type, index) => {
                        const activityDetails =
                          activityTypeMappings[type.type] ||
                          activityTypeMappings.default;

                        return (
                          <div
                            key={index + type.type}
                            className="group transform transition duration-400 ease-out
             hover:-translate-y-[3px] cursor-pointer will-change-transform"
                          >
                            <div
                              className="flex items-center gap-x-2 px-2 py-1 rounded-md
               transition-colors duration-400 ease-out
               group-hover:bg-muted/40 group-hover:text-foreground"
                              onClick={(e) => {
                                e.stopPropagation();
                                addTimesheetActivityEntry({
                                  dayEntryId: row.id,
                                  activityId: type.id,
                                });
                              }}
                            >
                              <PlusAdd
                                className="h-4 w-4 transition duration-400 ease-out
                 group-hover:scale-110 group-hover:[&_path]:stroke-foreground"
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
                                className="transition-colors duration-400 ease-out group-hover:text-foreground"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </td>
          </tr>
        </Fragment>
      )}
    />
  );
};
