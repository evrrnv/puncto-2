'use client';
import React from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, Path, useForm } from 'react-hook-form';
import { z, ZodSchema } from 'zod';

import {
  Button,
  CustomSelect,
  DatePicker,
  Input,
  Label,
  RadioGroup,
  Switch,
  Textarea,
  TimeConverter,
} from '@/components';
import { useAppData } from '@/hooks';
import { cn } from '@/utils/general/mergeClass';

type BaseField = {
  name: string;
  label?: string;
  type:
    | 'text'
    | 'email'
    | 'password'
    | 'number'
    | 'select'
    | 'date'
    | 'radio'
    | 'switch'
    | 'label'
    | 'textarea'
    | 'timeConverter';
  options?: { label: string; value: string }[];
  placeholder?: string;
  disabled?: boolean;
  description?: string;
};

type GroupField = {
  type: 'group';
  fields: BaseField[];
  inlineLabel?: string;
};

type CustomField = {
  type: 'custom';
  name: string;
  component: React.ReactNode;
};

type Field = BaseField | GroupField | CustomField;

interface SettingsFormProps<T extends ZodSchema> {
  title: string;
  description: string;
  buttonTitle?: string;
  fields: Field[];
  schema: T;
  defaultValues: z.infer<T>;
  onSubmit?: (values: z.infer<T>) => void;
  onSwitchChange?: (values: z.infer<T>) => void;
}

function SettingsForm<T extends ZodSchema>({
  title,
  description,
  buttonTitle = 'Speichern',
  fields,
  schema,
  defaultValues,
  onSubmit,
  onSwitchChange,
}: SettingsFormProps<T>) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<z.infer<T>>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema as any),
    defaultValues,
  });

  const { userData } = useAppData();
  const isAdmin = userData[0]?.isAdmin;

  const isFieldDisabled = (fieldDisabled?: boolean) => {
    return !isAdmin && fieldDisabled;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getError = (name: string) => errors[name as keyof z.infer<T>] as any;

  const usesCustomLabel = (type: string) =>
    ['text', 'email', 'password', 'number', 'date'].includes(type);

  const renderBaseField = (field: BaseField, inGroup: boolean = false) => {
    const commonProps = {
      id: field.name,
      disabled: isFieldDisabled(field.disabled),
      ...(usesCustomLabel(field.type)
        ? {}
        : { placeholder: field.placeholder }),
      ...register(field.name as Path<z.infer<T>>, {
        valueAsNumber: field.type === 'number',
      }),
    };

    switch (field.type) {
      case 'radio':
        return (
          <Controller
            name={field.name as Path<z.infer<T>>}
            control={control}
            render={({ field: controllerField }) => (
              <RadioGroup
                name={field.name}
                options={field.options || []}
                value={controllerField.value}
                onChange={controllerField.onChange}
                disabled={isFieldDisabled(field.disabled)}
                className={
                  isFieldDisabled(field.disabled) ? 'text-gray-400' : ''
                }
              />
            )}
          />
        );
      case 'select':
        return (
          <Controller
            name={field.name as Path<z.infer<T>>}
            control={control}
            render={({ field: controllerField }) => (
              <CustomSelect
                inputId={field.name}
                value={
                  field.options?.find(
                    (opt) => opt.value === controllerField.value,
                  ) ?? null
                }
                onChange={(selected) =>
                  controllerField.onChange(
                    (selected as { value: string })?.value,
                  )
                }
                options={field.options}
                placeholder={field.placeholder || 'Wählen...'}
                isDisabled={isFieldDisabled(field.disabled)}
                fullWidth={!inGroup}
                error={getError(field.name)?.message}
              />
            )}
          />
        );
      case 'textarea':
        return (
          <div className="w-1/2">
            <Textarea
              {...commonProps}
              className={isFieldDisabled(field.disabled) ? 'bg-gray-300' : ''}
            />
          </div>
        );
      case 'timeConverter':
        return (
          <div>
            <TimeConverter
              {...commonProps}
              className={isFieldDisabled(field.disabled) ? 'bg-gray-300' : ''}
            />
          </div>
        );
      case 'date':
        return (
          <div className="w-1/2">
            <Controller
              name={field.name as Path<z.infer<T>>}
              control={control}
              render={({ field: controllerField }) => (
                <DatePicker
                  value={controllerField.value ?? null}
                  onChange={(date) => controllerField.onChange(date)}
                  disabled={isFieldDisabled(field.disabled)}
                  label={field.label}
                  className="w-full"
                  error={!!getError(field.name)}
                  helperText={getError(field.name)?.message}
                />
              )}
            />
          </div>
        );
      case 'switch':
        return (
          <Controller
            name={field.name as Path<z.infer<T>>}
            control={control}
            render={({ field: controllerField }) => {
              const isChecked = controllerField.value;

              const handleSwitchChange = (checked: boolean) => {
                controllerField.onChange(checked);
                if (onSwitchChange) {
                  onSwitchChange({
                    [field.name]: checked,
                  });
                }
              };

              return (
                <div className="flex items-center space-x-2 w-[180px]">
                  <Switch
                    id={`switch-${field.name}`}
                    checked={isChecked}
                    onCheckedChange={handleSwitchChange}
                    className="hover:scale-110 cursor-pointer"
                    disabled={isFieldDisabled(field.disabled)}
                  />
                  <Label
                    htmlFor={`switch-${field.name}`}
                    className={`inline-block rounded-md px-3 py-1 text-xs font-medium ${
                      isChecked
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {isChecked ? 'Aktiv' : 'Inaktiv'}
                  </Label>
                </div>
              );
            }}
          />
        );
      case 'label':
        return <></>;
      default:
        const watchedValue = watch(field.name as Path<z.infer<T>>);
        return (
          <div className={inGroup ? '' : 'w-1/2'}>
            <Input
              label={field.label}
              type={field.type}
              value={watchedValue ?? ''}
              error={getError(field.name)?.message}
              {...commonProps}
              className={cn(
                isFieldDisabled(field.disabled) ? 'bg-gray-300' : '',
              )}
            />
          </div>
        );
    }
  };

  const renderGroupField = (field: GroupField, index: number) => {
    const [left, right] = field.fields;

    return (
      <div key={`group-${index}`} className="flex items-end gap-4 w-1/2">
        <div className="flex flex-col flex-1">
          {renderBaseField(left, true)}
        </div>

        {field.inlineLabel && (
          <div className="mb-1 text-gray-600 text-sm self-center">
            {field.inlineLabel}
          </div>
        )}

        <div className="flex flex-col flex-1">
          {renderBaseField(right, true)}
        </div>
      </div>
    );
  };

  const renderField = (field: Field, index: number) => {
    if (field.type === 'group') return renderGroupField(field, index);
    if (field.type === 'custom')
      return (
        <div key={field.name}>
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {React.cloneElement(field.component as React.ReactElement<any>, {
            getAllFormValues: watch(),
          })}
        </div>
      );
    return (
      <div key={field.name} className="flex flex-col mt-6">
        {renderBaseField(field)}
      </div>
    );
  };

  const allFieldsDisabled = fields.every((field) =>
    field.type === 'group'
      ? field.fields.every((f) => f.disabled)
      : field.type === 'custom'
        ? false
        : isFieldDisabled(field.disabled),
  );

  return (
    <div className="w-full">
      {(title || description) && (
        <div className="mb-8">
          {title && (
            <h1 className="text-2xl font-normal text-first mb-4">{title}</h1>
          )}
          {description && (
            <p className="text-gray-400 mb-4 font-normal">{description}</p>
          )}
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit ?? (() => {}))}
        className="space-y-4"
      >
        {fields.map(renderField)}

        {!allFieldsDisabled && (
          <Button type="submit" variant="default" className="mt-4">
            {buttonTitle}
          </Button>
        )}
      </form>
    </div>
  );
}
export default SettingsForm;
