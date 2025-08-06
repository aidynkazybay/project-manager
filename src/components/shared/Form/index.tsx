// libraries
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import type { AnyObjectSchema, InferType } from 'yup';
// types
import type { FormProps } from 'types/form';

const Form = <T extends AnyObjectSchema>({
  children,
  onSubmit,
  schema,
  className,
  ...formOptions
}: FormProps<T>) => {
  const methods = useForm<InferType<T>>({
    resolver: yupResolver(schema),
    mode: 'onChange',
    ...formOptions,
  });

  const handleSubmit = async (data: InferType<T>) => {
    await onSubmit(data);
    methods.reset();
  };

  return (
    <FormProvider {...methods}>
      <form
        className={className}
        noValidate
        onSubmit={methods.handleSubmit(handleSubmit)}
      >
        {children}
      </form>
    </FormProvider>
  );
};

export default Form;
