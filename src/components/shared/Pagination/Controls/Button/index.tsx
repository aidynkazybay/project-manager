// libraries
import type { FC, ReactNode } from 'react';
import clsx from 'clsx';

type PaginationControlsButtonProps = {
  active?: boolean;
  className?: string;
  children: ReactNode;
  disabled?: boolean;
  onClick: () => void;
};

const PaginationControlsButton: FC<PaginationControlsButtonProps> = ({
  active = false,
  className,
  children,
  disabled = false,
  onClick,
}) => (
  <button
    className={clsx(
      'pagination-btn',
      { active, disabled },
      className,
    )}
    disabled={disabled}
    onClick={onClick}
    type="button"
  >
    {children}
  </button>
);

export default PaginationControlsButton;
