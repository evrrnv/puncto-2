import { useState } from 'react';

import { CheckboxLabel } from './Checkbox';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof CheckboxLabel> = {
  title: 'Components/Checkbox',
  component: CheckboxLabel,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Accept Terms',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof CheckboxLabel>;

type CheckboxArgs = React.ComponentProps<typeof CheckboxLabel>;

const DefaultComponent = (args: CheckboxArgs) => {
  const [checked, setChecked] = useState(false);
  return <CheckboxLabel {...args} checked={checked} onChange={setChecked} />;
};

const CheckedByDefaultComponent = (args: CheckboxArgs) => {
  const [checked, setChecked] = useState(true);
  return <CheckboxLabel {...args} checked={checked} onChange={setChecked} />;
};

const DisabledComponent = (args: CheckboxArgs) => {
  const [checked, setChecked] = useState(false);
  return (
    <CheckboxLabel {...args} checked={checked} onChange={setChecked} disabled />
  );
};

export const Default: Story = {
  render: (args) => <DefaultComponent {...args} />,
};

export const CheckedByDefault: Story = {
  render: (args) => <CheckedByDefaultComponent {...args} />,
};

export const Disabled: Story = {
  render: (args) => <DisabledComponent {...args} />,
};
