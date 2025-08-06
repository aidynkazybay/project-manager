// libraries
import type { ComponentType, ReactNode } from 'react';
import type {
  ControllerFieldState,
  ControllerRenderProps,
  FieldPath,
  FieldValues,
  SubmitHandler,
  UseFormProps,
  UseFormStateReturn,
} from 'react-hook-form';
import type { Intent } from '@blueprintjs/core';
import type { AnyObjectSchema, InferType } from 'yup';

export type FormProps<T extends AnyObjectSchema> = {
  className?: string;
  children: ReactNode;
  schema: T;
  onSubmit: SubmitHandler<InferType<T>>;
} & Omit<UseFormProps<InferType<T>>, 'resolver'>;

export type FormControlRenderParams<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  field: ControllerRenderProps<TFieldValues, TName> & { id: string };
  fieldState: ControllerFieldState;
  formState: UseFormStateReturn<TFieldValues>;
  intent?: Intent;
};

export type FormControlRenderFn<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = (params: FormControlRenderParams<TFieldValues, TName>) => ReactNode;

export type DropdownOption = {
  label: string;
  value: string;
};

export type FormFieldProps<TFieldValues extends FieldValues> = {
  name: FieldPath<TFieldValues>;
  accept?: string;
  className?: string;
  disabled?: boolean;
  label?: string;
  minDate?: Date;
  options?: DropdownOption[];
  placeholder?: string;
  rows?: number;
};

export type FormField<TFieldValues extends FieldValues> =
  FormFieldProps<TFieldValues> & {
    component: ComponentType<FormFieldProps<TFieldValues>>;
  };
