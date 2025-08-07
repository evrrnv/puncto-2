import { Schema } from 'queryClient';

export enum SortDirection {
  asc = 'asc',
  desc = 'desc',
}

export type KeysEnum<T> = { [P in keyof Required<T>]: true };

export type FieldConstruct<T> = {
  type:
    | 'id'
    | 'string'
    | 'enum'
    | 'integer'
    | 'float'
    | 'boolean'
    | 'date'
    | 'time'
    | 'datetime'
    | 'timestamp'
    | 'object'
    | 'entity'
    | 'email'
    | 'phone';
  isArray: boolean;
  isRequired: boolean;
  isSortable: boolean;
  isSearchable: boolean;
  formatter: (value: T) => string;
};

export type TypeKeysEnum<T> = { [P in keyof Required<T>]: FieldConstruct<T> };

export type BooleanValue = 'true' | 'false' | 'All';

export type S3Resource = NonNullable<Schema['User']['type']['avatar']>;

export enum ValueSubmitTrigger {
  Blur = 'blur',
  Enter = 'enter',
  Escape = 'escape',
  Tab = 'tab',
  ShiftTab = 'shiftTab',
  ArrowUp = 'arrowUp',
  ArrowDown = 'arrowDown',
  ArrowLeft = 'arrowLeft',
  ArrowRight = 'arrowRight',
}

export enum LanguageFilterType {
  All = 'Alle',
  DE = 'DE',
  EN = 'EN',
}
