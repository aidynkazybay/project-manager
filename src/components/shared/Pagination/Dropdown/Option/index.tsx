// libraries
import type { FC } from 'react';

type PaginationDropdownOptionProps = {
  option: number;
};

const PaginationDropdownOption: FC<PaginationDropdownOptionProps> = ({ option }) => (
  <option
    className="pagination-dropdown-option"
    value={option}
  >
    {option}
  </option>
);

export default PaginationDropdownOption;
