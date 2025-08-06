// libraries
import {
  type IconName, type Intent, OverlayToaster, type Toaster,
} from '@blueprintjs/core';

let toaster: Toaster | undefined;

const getToaster = async (): Promise<Toaster> => {
  if (!toaster) {
    toaster = await OverlayToaster.create({
      canEscapeKeyClear: true,
      maxToasts: 5,
      position: 'top-right',
    });
  }

  return toaster;
};

const showToast = async (
  message: string,
  intent: Intent,
  icon: IconName,
) => {
  const toast = await getToaster();

  toast.show({
    message,
    intent,
    icon,
    timeout: 3000,
    isCloseButtonShown: false,
  });
};

export const showSuccessToast = (message: string) => showToast(
  message,
  'success',
  'tick',
);

export const showErrorToast = (message: string) => showToast(
  message,
  'danger',
  'error',
);
