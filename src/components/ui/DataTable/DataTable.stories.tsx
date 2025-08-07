import { useState } from 'react';

import { Meta, StoryObj } from '@storybook/react';
import {
  ColumnDef,
  getCoreRowModel,
  useReactTable,
  Row,
  CellContext,
} from '@tanstack/react-table';

import { Input } from '@/components';

import { DataTable } from './DataTable';

/* ------------------------------------------------------------------ */
/*  Types & mock data                                                 */
/* ------------------------------------------------------------------ */

type Person = {
  name: string;
  age: number;
  job: string;
};

const mockData: Person[] = [
  { name: 'Alice', age: 28, job: 'Designer' },
  { name: 'Bob', age: 35, job: 'Engineer' },
  { name: 'Charlie', age: 42, job: 'Manager' },
];

const emptyData: Person[] = [];

/* ------------------------------------------------------------------ */
/*  Column definitions                                                */
/* ------------------------------------------------------------------ */

const columns: ColumnDef<Person>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ getValue }) => <span>{getValue<string>()}</span>,
  },
  {
    accessorKey: 'age',
    header: 'Age',
    cell: ({ getValue }) => <span>{getValue<number>()}</span>,
  },
  {
    accessorKey: 'job',
    header: 'Job',
    cell: ({ getValue }) => <span>{getValue<string>()}</span>,
  },
];

/* ------------------------------------------------------------------ */
/*  Storybook meta                                                    */
/* ------------------------------------------------------------------ */

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A reusable, flexible table component built with `@tanstack/react-table` and styled with Tailwind CSS. Supports loading, expandable rows, editable cells, and more.',
      },
    },
  },
};

export default meta;

/* ------------------------------------------------------------------ */
/*  Helper components for each story                                  */
/* ------------------------------------------------------------------ */

const DefaultTable = () => {
  const table = useReactTable({
    data: mockData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <DataTable
      table={table}
      getRowProps={() => ({ className: 'hover:bg-muted' })}
      getCellProps={() => ({ className: 'p-4' })}
      getColumnMinWidth={(column) => (column.id === 'age' ? '60px' : '120px')}
    />
  );
};
DefaultTable.displayName = 'DefaultTable';

const LoadingTable = () => {
  const table = useReactTable({
    data: [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return <DataTable table={table} isLoading />;
};
LoadingTable.displayName = 'LoadingTable';

const ExpandableRowsTable = () => {
  const [expanded, setExpanded] = useState({});

  const table = useReactTable({
    data: mockData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    state: { expanded },
    onExpandedChange: setExpanded,
    getRowCanExpand: () => true,
  });

  return (
    <DataTable
      table={table}
      getRowProps={(row) => ({
        className: 'hover:bg-muted cursor-pointer',
        onClick: () => row.toggleExpanded(),
      })}
      getCellProps={() => ({ className: 'p-4' })}
      getColumnMinWidth={() => '150px'}
      renderExpandedRow={(row: Row<Person>) => (
        <tr>
          <td
            colSpan={columns.length}
            className="p-4 bg-muted/30 text-sm text-gray-500"
          >
            More details about <strong>{row.original.name}</strong> go here.
          </td>
        </tr>
      )}
    />
  );
};
ExpandableRowsTable.displayName = 'ExpandableRowsTable';

const EditableCellsTable = () => {
  const [data, setData] = useState<Person[]>(mockData);

  const editableCell = (label: string, type: 'text' | 'number' = 'text') => {
    const EditableCell = ({ row, column }: CellContext<Person, unknown>) => {
      const value = row.getValue(column.id);
      return (
        <Input
          label={label}
          type={type}
          value={value?.toString()}
          onChange={(e) => {
            const newData = [...data];
            newData[row.index] = {
              ...newData[row.index],
              [column.id]:
                type === 'number'
                  ? parseInt(e.target.value, 10) || 0
                  : e.target.value,
            };
            setData(newData);
          }}
          className="mb-1"
        />
      );
    };
    EditableCell.displayName = `EditableCell-${label}`;
    return EditableCell;
  };

  const editableColumns: ColumnDef<Person>[] = [
    { accessorKey: 'name', header: 'Name', cell: editableCell('Name') },
    { accessorKey: 'age', header: 'Age', cell: editableCell('Age', 'number') },
    { accessorKey: 'job', header: 'Job', cell: editableCell('Job') },
  ];

  const table = useReactTable({
    data,
    columns: editableColumns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <DataTable
      table={table}
      getCellProps={() => ({ className: 'p-4 align-top' })}
      getRowProps={() => ({ className: 'hover:bg-muted' })}
    />
  );
};
EditableCellsTable.displayName = 'EditableCellsTable';

const NoDataTable = () => {
  const table = useReactTable({
    data: emptyData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <DataTable
      table={table}
      getCellProps={() => ({ className: 'p-4' })}
      getRowProps={() => ({ className: 'hover:bg-muted' })}
    />
  );
};
NoDataTable.displayName = 'NoDataTable';

/* 👇 This wrapper gives the render function a display-name */
function NoDataStory() {
  return <NoDataTable />;
}
NoDataStory.displayName = 'NoDataStory';

/* ------------------------------------------------------------------ */
/*  Stories                                                           */
/* ------------------------------------------------------------------ */

type Story = StoryObj<typeof DataTable>;

export const Default: Story = {
  name: 'Default Table',
  render: () => <DefaultTable />,
};

export const Loading: Story = {
  name: 'Loading State',
  render: () => <LoadingTable />,
};

export const ExpandableRows: Story = {
  name: 'Expandable Rows',
  render: () => <ExpandableRowsTable />,
};

export const EditableCells: Story = {
  name: 'Editable Cells',
  render: () => <EditableCellsTable />,
};

export const NoData: Story = {
  name: 'No Data Available',
  render: NoDataStory,
};
