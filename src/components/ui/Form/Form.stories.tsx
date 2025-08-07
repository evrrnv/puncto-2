import { useForm, UseFormReturn } from 'react-hook-form';

import { Button } from '../Button/Button';
import { Input } from '../Input/Input';

import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormDescription,
} from './Form';

import type { Meta, StoryObj } from '@storybook/react';

type FormValues = {
  email: string;
};

const meta: Meta = {
  title: 'Components/Form',
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj;

const DefaultComponent = () => {
  const form: UseFormReturn<FormValues> = useForm<FormValues>({
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = (data: FormValues) => {
    alert(`Submitted: ${JSON.stringify(data)}`);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4 w-full max-w-sm"
      >
        <FormField
          control={form.control}
          name="email"
          rules={{
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Invalid email format',
            },
          }}
          render={({ field, fieldState }) => (
            <FormItem>
              <FormControl>
                <Input
                  label="Email Address"
                  placeholder="you@example.com"
                  error={fieldState.error?.message}
                  {...field}
                />
              </FormControl>
              <FormDescription>
                This is the email we’ll contact you at.
              </FormDescription>
            </FormItem>
          )}
        />
        <Button variant="default" type="submit">
          Submit
        </Button>
      </form>
    </Form>
  );
};

export const Default: Story = {
  render: () => <DefaultComponent />,
};
