// libraries
import type { FC, ReactNode } from 'react';
import { Dialog, DialogBody } from '@blueprintjs/core';

type ModalProps = {
  children: ReactNode;
  isOpen: boolean;
  title?: string;
  onClose: () => void;
};

const Modal: FC<ModalProps> = ({
  children,
  isOpen,
  onClose,
  title,
}) => (
  <Dialog
    canEscapeKeyClose
    canOutsideClickClose
    className="modal"
    isOpen={isOpen}
    onClose={onClose}
    title={title}
  >
    <DialogBody className="modal-body">
      {children}
    </DialogBody>
  </Dialog>
);

export default Modal;
