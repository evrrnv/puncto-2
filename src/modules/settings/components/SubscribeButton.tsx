import { Button, ButtonProps } from '@/components';

import { useFormContext } from '../hooks/form-context';

export default function SubscribeButton({
  label,
  variant,
}: {
  label: string;
  variant: ButtonProps['variant'];
}) {
  const form = useFormContext();
  return (
    <form.Subscribe
      selector={(formState) => [formState.canSubmit, formState.isSubmitting]}
    >
      {([canSubmit, isSubmitting]) => (
        <Button type="submit" variant={variant} disabled={!canSubmit}>
          {isSubmitting ? '...' : label}
        </Button>
      )}
    </form.Subscribe>
  );
}
