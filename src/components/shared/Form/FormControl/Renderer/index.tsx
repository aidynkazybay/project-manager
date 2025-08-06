// libraries
import type { FieldPath, FieldValues } from 'react-hook-form';
import { FormGroup, type Intent } from '@blueprintjs/core';
import clsx from 'clsx';
// types
import type { FormControlRenderFn, FormControlRenderParams } from 'types/form';

type FormControlRendererProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = FormControlRenderParams<TFieldValues, TName> & {
  label?: string;
  className?: string;
  render: FormControlRenderFn<TFieldValues, TName>;
};

const FormControlRenderer = <
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
    field,
    fieldState,
    formState,
    label,
    className,
    render,
  }: FormControlRendererProps<TFieldValues, TName>) => {
  const errorMessage = fieldState.error?.message ?? null;
  const intent: Intent = errorMessage ? 'danger' : 'none';

  return (
    <FormGroup
      className={clsx(className)}
      helperText={errorMessage}
      intent={intent}
      label={label}
      labelFor={field.id}
    >
      {render({
        field,
        fieldState,
        formState,
        intent,
      })}
    </FormGroup>
  );
};

export default FormControlRenderer;
