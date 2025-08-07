import Header from './Header';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Header> = {
  title: 'Layout/Header',
  component: Header,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Header>;

export const Default: Story = {
  render: () => (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="pt-20 px-4 text-sm">
        <p>This simulates page content below the header.</p>
      </main>
    </div>
  ),
};
