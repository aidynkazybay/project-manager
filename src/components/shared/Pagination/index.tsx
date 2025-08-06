// libraries
import type { FC } from 'react';
// components
import PaginationControls from 'components/shared/Pagination/Controls';
import PaginationDropdown from 'components/shared/Pagination/Dropdown';
// hooks
import { usePagination } from 'components/shared/Pagination/usePagination';

type PaginationProps = {
  totalPages: number;
  onPaginate: (page: number, size: number) => void;
};

const Pagination: FC<PaginationProps> = ({
  totalPages,
  onPaginate,
}) => {
  const {
    currentPage,
    pageSize,
    handlePageChange,
    handlePageSizeChange,
    handlePrevClick,
    handleNextClick,
  } = usePagination(onPaginate);

  const onNextClick = () => handleNextClick(totalPages);

  return (
    <nav aria-label="Pagination" className="pagination">
      <PaginationControls
        currentPage={currentPage}
        onNextClick={onNextClick}
        onPageChange={handlePageChange}
        onPrevClick={handlePrevClick}
        totalPages={totalPages}
      />

      <PaginationDropdown
        onPageSizeChange={handlePageSizeChange}
        pageSize={pageSize}
      />
    </nav>
  );
};

export default Pagination;
