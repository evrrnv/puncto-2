import { useState } from 'react';

import { Box, CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import dayjs from 'dayjs';

import { theme } from '@/theme';

import { DatePicker } from './DatePicker';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof DatePicker> = {
  title: 'Components/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;

type Story = StoryObj<typeof DatePicker>;

const DefaultComponent = () => {
  const [date, setDate] = useState<Date | null>(null);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box width={300}>
        <DatePicker value={date} onChange={setDate} label="Pick a date" />
      </Box>
    </ThemeProvider>
  );
};

const WithMinMaxDatesComponent = () => {
  const [date, setDate] = useState<Date | null>(new Date());
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box width={300}>
        <DatePicker
          value={date}
          onChange={setDate}
          minDate={dayjs().subtract(7, 'day').toDate()}
          maxDate={dayjs().add(7, 'day').toDate()}
          label="Date within a week"
        />
      </Box>
    </ThemeProvider>
  );
};

const DisabledComponent = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <Box width={300}>
      <DatePicker value={new Date()} onChange={() => {}} disabled />
    </Box>
  </ThemeProvider>
);

const ErrorStateComponent = () => {
  const [date, setDate] = useState<Date | null>(null);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box width={300}>
        <DatePicker
          value={date}
          onChange={setDate}
          label="Required Date"
          required
          error
          helperText="This field is required"
        />
      </Box>
    </ThemeProvider>
  );
};

export const Default: Story = {
  render: () => <DefaultComponent />,
};

export const WithMinMaxDates: Story = {
  render: () => <WithMinMaxDatesComponent />,
};

export const Disabled: Story = {
  render: () => <DisabledComponent />,
};

export const ErrorState: Story = {
  render: () => <ErrorStateComponent />,
};
