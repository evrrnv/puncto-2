import { Meta, StoryObj } from '@storybook/react';

import { Heading } from './Heading';

const meta: Meta<typeof Heading> = {
  title: 'Components/Heading',
  component: Heading,
  tags: ['autodocs'],
  args: {
    children: 'Übersicht der Verträge',
  },
};

export default meta;
type Story = StoryObj<typeof Heading>;

export const H1: Story = {
  args: {
    as: 'h1',
    size: '2xl',
  },
};

export const H2: Story = {
  args: {
    as: 'h2',
    size: 'xl',
  },
};

export const H3Muted: Story = {
  args: {
    as: 'h3',
    size: 'lg',
    className: 'text-muted-foreground',
  },
};
