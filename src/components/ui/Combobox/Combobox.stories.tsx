import { useState } from 'react';

import { Combobox } from './Combobox';

import type { Meta, StoryObj } from '@storybook/react';

const exampleOptions = [
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Svelte', value: 'svelte' },
  { label: 'Angular', value: 'angular' },
];

const meta: Meta<typeof Combobox> = {
  title: 'Components/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  argTypes: {
    placeholder: { control: 'text' },
    emptyText: { control: 'text' },
    searchMin: { control: 'number' },
  },
  args: {
    options: exampleOptions,
    placeholder: 'Select a framework',
    emptyText: 'No frameworks found.',
    searchMin: 2,
  },
};

export default meta;

type Story = StoryObj<typeof Combobox>;
type ComboboxArgs = React.ComponentProps<typeof Combobox>;

const DefaultComponent = (args: ComboboxArgs) => {
  const [selected, setSelected] = useState('');
  return <Combobox {...args} value={selected} onChange={setSelected} />;
};

const PreselectedComponent = (args: ComboboxArgs) => {
  const [selected, setSelected] = useState('react');
  return <Combobox {...args} value={selected} onChange={setSelected} />;
};

const NoSearchComponent = (args: ComboboxArgs) => {
  const [selected, setSelected] = useState('');
  return <Combobox {...args} value={selected} onChange={setSelected} />;
};

export const Default: Story = {
  render: (args) => <DefaultComponent {...args} />,
};

export const Preselected: Story = {
  render: (args) => <PreselectedComponent {...args} />,
};

export const NoSearch: Story = {
  args: {
    searchMin: 10,
  },
  render: (args) => <NoSearchComponent {...args} />,
};
