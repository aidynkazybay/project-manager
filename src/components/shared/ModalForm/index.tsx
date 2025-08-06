// libraries
import type { ReactNode } from 'react';
import type { AnyObjectSchema, InferType } from 'yup';
import clsx from 'clsx';
// components
import Button from 'components/shared/Button';
import Form from 'components/shared/Form';
// helpers
import { handleErrorToast } from 'helpers/error';
import { showSuccessToast } from 'helpers/toast';
// types
import type { FormProps } from 'types/form';

type ModalFormProps<T extends AnyObjectSchema> = Omit<FormProps<T>, 'onSubmit'> & {
  buttonText: string;
  className?: string;
  children: ReactNode;
  errorMessage?: string;
  isLoading?: boolean;
  successMessage?: string;
  onClose: () => void;
  onSubmitFn: (data: InferType<T>) => Promise<void>;
};

const ModalForm = <T extends AnyObjectSchema>({
  buttonText,
  className,
  children,
  errorMessage,
  isLoading,
  successMessage,
  onClose,
  onSubmitFn,
  ...rest
}: ModalFormProps<T>) => {
  const handleSubmit = async (data: InferType<T>) => {
    try {
      await onSubmitFn(data);
      if (successMessage) {
        showSuccessToast(successMessage);
      }
      onClose();
    } catch (error) {
      handleErrorToast(error, errorMessage);
    }
  };

  const submitButtonText = isLoading ? 'Загрузка' : buttonText;

  return (
    <Form<T> {...rest} className={clsx(className)} onSubmit={handleSubmit}>
      {children}
      <div className="form-buttons">
        <Button
          className="form-btn"
          disabled={isLoading}
          onClick={onClose}
          type="button"
          variant="outlined"
        >
          Отмена
        </Button>
        <Button className="form-btn" disabled={isLoading} type="submit">
          {submitButtonText}
        </Button>
      </div>
    </Form>
  );
};

export default ModalForm;
