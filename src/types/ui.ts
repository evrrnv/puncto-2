import { GroupBase, Props as ReactSelectProps } from 'react-select';

import { SelectOption } from './timesheet';

export type Option = {
  label: string;
  value: string;
  isAddTask?: boolean;
};

export interface CustomSelectProps
  extends Omit<
    ReactSelectProps<SelectOption, boolean, GroupBase<SelectOption>>,
    'classNames'
  > {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  wrapperClassName?: string;
  inputId?: string;
  ariaLabel?: string;
}
