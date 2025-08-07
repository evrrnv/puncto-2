import * as Icons from '@/assets/icons';

import { Icon } from './Icon';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Icon> = {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: {
    size: 24,
    color: '#000',
    strokeWidth: 2,
    fill: 'none',
  },
};

export default meta;
type Story = StoryObj<typeof Icon>;

export const Default: Story = {
  args: {
    src: Icons.ArrowSelect,
  },
};

export const WithFlip: Story = {
  args: {
    src: Icons.ArrowSelect,
    flip: 'vertical',
  },
};

export const WithRotation: Story = {
  args: {
    src: Icons.ArrowSelect,
    rotate: 90,
  },
};

export const Animated: Story = {
  args: {
    src: Icons.ArrowSelect,
    animation: 'bounce',
  },
};

export const Filled: Story = {
  args: {
    src: Icons.ArrowSelect,
    fill: '#10b981',
  },
};
