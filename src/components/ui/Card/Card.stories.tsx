import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './Card';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Welcome to Puncto</CardTitle>
        <CardDescription>This is a sample card header</CardDescription>
      </CardHeader>
      <CardContent>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed dignissim
        diam vel nunc vehicula, sed dignissim eros convallis.
      </CardContent>
      <CardFooter>
        <button className="text-blue-600 hover:underline">Learn more</button>
      </CardFooter>
    </Card>
  ),
};
