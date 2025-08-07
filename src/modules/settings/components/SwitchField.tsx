import { useStore } from '@tanstack/react-form';

import { Label, Switch, Text } from '@/components';

import { useFieldContext } from '../hooks/form-context';

export default function SwitchField({ label }: { label: string }) {
  const field = useFieldContext<boolean>();
  const errors = useStore(field.store, (state) => state.meta.errors);

  return (
    <div className="flex flex-row items-center justify-between min-w-[300px]">
      <div className="space-y-0.5">
        <Label>
          <Text size="sm">{label}</Text>
        </Label>
      </div>
      <Switch
        checked={field.state.value}
        onCheckedChange={field.handleChange}
      />
      {errors.map((error: string) => (
        <Text key={error} variant="danger" size="sm" className="mt-2">
          {error}
        </Text>
      ))}
    </div>
  );
}
