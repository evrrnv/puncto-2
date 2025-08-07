import { createFormHook, FormValidateOrFn } from '@tanstack/react-form';

import { Label } from '@/components';

import CheckboxField from '../components/CheckboxField';
import DateForm from '../components/DateForm';
import PasswordInputField from '../components/PasswordInputfield';
import RadioAccordionField from '../components/RadioAccordionField';
import RadioButtonField from '../components/RadioButtonField';
import SelectField from '../components/SelectField';
import SubscribeButton from '../components/SubscribeButton';
import SwitchField from '../components/SwitchField';
import TextField from '../components/Textfield';
import TimeConverterField from '../components/TimeConverterField';

import { fieldContext, formContext } from './form-context';

export type FormConfig<TData> = {
  defaultValues: TData;
  onSubmit: (values: TData) => Promise<void | string>;
  onSubmitValidate?: FormValidateOrFn<TData>;
  onChange?: (store: unknown) => void;
};

const formHook = createFormHook({
  fieldComponents: {
    TextField,
    PasswordInputField,
    SwitchField,
    SelectField,
    Label,
    CheckboxField,
    RadioButtonField,
    TimeConverterField,
    DateForm,
    RadioAccordionField,
  },
  formComponents: {
    SubscribeButton,
  },
  fieldContext,
  formContext,
});

export const useAppForm = formHook.useAppForm;
