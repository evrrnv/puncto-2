/* eslint-disable @typescript-eslint/no-unused-vars */
import { RowData } from '@tanstack/react-table';

declare module '@tanstack/react-table' {
  // Extend ColumnMeta
  interface ColumnMeta<TData extends RowData, TValue> {
    headerTitle?: string;
    headerClassName?: string;
    cellClassName?: string;
  }

  // Extend RowData
  interface RowData {
    activityEntry?: RowData[]; // Make activityEntry optional and recursive
  }
}

export type ListViewType = 'today' | 'week' | 'month';
