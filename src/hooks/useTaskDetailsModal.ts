// libraries
import { useCallback, useState } from 'react';
// types
import type { TaskDetailsModalType } from 'types/task';

type UseTaskDetailsModalReturn = {
  modalType: TaskDetailsModalType;
  openModal: (type: Exclude<TaskDetailsModalType, null>) => void;
  closeModal: () => void;
};

export const useTaskDetailsModal = (): UseTaskDetailsModalReturn => {
  const [modalType, setModalType] = useState<TaskDetailsModalType | null>(null);

  const openModal = useCallback((type: Exclude<TaskDetailsModalType, null>) => setModalType(type), []);

  const closeModal = useCallback(() => setModalType(null), []);

  return { modalType, openModal, closeModal };
};
