import React from 'react';

import { toast } from './toast';
import ToastContainer from './ToastContainer';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof ToastContainer> = {
  title: 'Components/ToastContainer',
  component: ToastContainer,
  tags: ['autodocs'],
  args: {
    position: 'top-right',
    autoClose: 3000,
    hideProgressBar: false,
    newestOnTop: false,
    closeOnClick: true,
    rtl: false,
    pauseOnFocusLoss: true,
    draggable: true,
    pauseOnHover: true,
    theme: 'light',
  },
};

export default meta;

type Story = StoryObj<typeof ToastContainer>;

const buttonStyle = {
  padding: '8px 16px',
  borderRadius: '4px',
  marginRight: '8px',
  border: 'none',
  cursor: 'pointer',
  color: 'white',
};

const getButton = (label: string, onClick: () => void, bgColor: string) => (
  <button
    onClick={onClick}
    style={{ ...buttonStyle, backgroundColor: bgColor }}
  >
    {label}
  </button>
);

export const AllTypes: Story = {
  render: (args) => (
    <>
      <div style={{ marginBottom: '16px' }}>
        {getButton('Success', () => toast.success('Success toast!'), '#22c55e')}
        {getButton('Error', () => toast.error('Error toast!'), '#ef4444')}
        {getButton('Info', () => toast.info('Info toast!'), '#3b82f6')}
        {getButton('Warning', () => toast.warning('Warning toast!'), '#f59e0b')}
        {getButton('Default', () => toast.default('Default toast!'), '#6b7280')}
      </div>
      <ToastContainer {...args} />
    </>
  ),
};
