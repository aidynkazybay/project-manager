// libraries
import type { FC } from 'react';

type DropdownTriggerProps = {
  disabled?: boolean;
  label?: string;
  placeholder?: string;
};

const DropdownTrigger: FC<DropdownTriggerProps> = ({
  disabled,
  label,
  placeholder,
}) => {
  const triggerText = label || placeholder || 'Выберите';

  return (
    <button
      className="dropdown-btn"
      disabled={disabled}
      type="button"
    >
      {triggerText}
    </button>
  );
};

export default DropdownTrigger;
