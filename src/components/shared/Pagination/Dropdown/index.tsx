// libraries
import { type ChangeEvent, type FC, useId } from 'react';
// components
import PaginationDropdownOption from 'components/shared/Pagination/Dropdown/Option';
// constants
import { PAGE_SIZE_OPTIONS } from 'constants/pagination';
// static
import ArrowDownIcon from 'assets/icons/arrow_down.svg?react';

type PaginationDropdownProps = {
  pageSize: number;
  onPageSizeChange: (value: number) => void;
};

const PaginationDropdown: FC<PaginationDropdownProps> = ({
  pageSize,
  onPageSizeChange,
}) => {
  const pageSizeSelectId = useId();

  const handleChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    onPageSizeChange(Number(e.target.value));
  };

  return (
    <div className="pagination-dropdown">
      <label
        className="pagination-dropdown-label"
        htmlFor={pageSizeSelectId}
      >
        Элементов:
      </label>

      <div className="pagination-dropdown-wrapper">
        <select
          className="pagination-dropdown-select"
          id={pageSizeSelectId}
          onChange={handleChange}
          value={pageSize}
        >
          {PAGE_SIZE_OPTIONS.map((option: number) => (
            <PaginationDropdownOption key={option} option={option} />
          ))}
        </select>

        <ArrowDownIcon aria-hidden className="pagination-dropdown-arrow" />
      </div>
    </div>
  );
};

export default PaginationDropdown;
