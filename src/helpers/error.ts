// helpers
import { showErrorToast } from 'helpers/toast';

export const handleErrorToast = (error: unknown, message: string = 'Ошибка') => {
  let errorMessage = 'Произошла ошибка';

  if (error instanceof Error) {
    errorMessage = error.message;
  }

  const fullMessage = `${message}: ${errorMessage}`;

  showErrorToast(fullMessage);
  throw new Error(fullMessage);
};
