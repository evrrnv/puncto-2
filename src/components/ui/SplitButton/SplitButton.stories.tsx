import { Meta, StoryObj } from '@storybook/react';

import { SplitButton } from './SplitButton';

import type { ButtonVariant } from '@/components/ui/Button/Button';

const meta: Meta<typeof SplitButton> = {
  title: 'Components/SplitButton',
  component: SplitButton,
  tags: ['autodocs'],
  args: {
    customStyle: 'default', // use actual variants from ButtonVariant now
    selectedOption: { label: 'Option 1', value: 'option1' },
    highlightedOption: { label: 'Option 2', value: 'option2' },
    options: [
      { label: 'Option 1', value: 'option1' },
      { label: 'Option 2', value: 'option2' },
      { label: 'Option 3', value: 'option3' },
    ],
    onChange: (option) => alert(`Selected: ${option.label}`),
  },
  argTypes: {
    customStyle: {
      control: 'select',
      options: [
        'default',
        'destructive',
        'outline',
        'ghost',
        'link',
        // no need to include 'primary' or other aliases unless you manually add support
      ] satisfies ButtonVariant[],
    },
  },
};

export default meta;

type Story = StoryObj<typeof SplitButton>;

export const DefaultVariant: Story = {
  args: {
    customStyle: 'default',
  },
};

export const Outline: Story = {
  args: {
    customStyle: 'outline',
  },
};
