// libraries
import { useCallback, useState } from 'react';

type UseModalReturn = {
  isOpen: boolean;
  toggleModal: () => void;
};

export const useModal = (): UseModalReturn => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = useCallback(() => setIsOpen((prev) => !prev), []);

  return { isOpen, toggleModal };
};
