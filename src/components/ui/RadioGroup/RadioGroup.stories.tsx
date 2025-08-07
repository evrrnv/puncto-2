import { useState } from 'react';

import { RadioGroup } from './RadioGroup';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof RadioGroup> = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  args: {
    options: [
      { label: 'Option A', value: 'a' },
      { label: 'Option B', value: 'b' },
      { label: 'Option C', value: 'c' },
    ],
  },
};

export default meta;

type Story = StoryObj<typeof RadioGroup>;

const DefaultComponent = (args: React.ComponentProps<typeof RadioGroup>) => {
  const [selected, setSelected] = useState('a');

  return (
    <div className="space-y-4">
      <RadioGroup {...args} value={selected} onChange={setSelected} />
      <div className="text-sm text-muted-foreground">
        Selected: <strong>{selected}</strong>
      </div>
    </div>
  );
};

export const Default: Story = {
  render: (args) => <DefaultComponent {...args} />,
};
