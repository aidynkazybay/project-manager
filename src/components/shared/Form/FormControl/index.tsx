// libraries
import { useId } from 'react';
import {
  Controller,
  type FieldPath,
  type FieldValues,
  useFormContext,
} from 'react-hook-form';
// components
import FormControlRenderer from 'components/shared/Form/FormControl/Renderer';
// types
import type { FormControlRenderFn } from 'types/form';

type FormControlProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  name: TName;
  children: FormControlRenderFn<TFieldValues, TName>;
  className?: string;
  label?: string;
};

const FormControl = <
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
    name,
    children,
    className,
    label,
  }: FormControlProps<TFieldValues, TName>) => {
  const { control } = useFormContext<TFieldValues>();
  const fieldId = useId();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => (
        <FormControlRenderer
          className={className}
          field={{ ...field, id: fieldId }}
          fieldState={fieldState}
          formState={formState}
          label={label}
          render={children}
        />
      )}
    />
  );
};

export default FormControl;
