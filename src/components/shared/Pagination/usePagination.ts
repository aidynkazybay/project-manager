// libraries
import { useState } from 'react';
// constants
import { DEFAULT_PAGE_SIZE } from 'constants/pagination';

type UsePaginationReturn = {
  currentPage: number;
  pageSize: number;
  handlePageChange: (page: number) => void;
  handlePageSizeChange: (size: number) => void;
  handlePrevClick: () => void;
  handleNextClick: (totalPages: number) => void;
};

export const usePagination = (
  onPaginate?: (page: number, pageSize: number) => void,
): UsePaginationReturn => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    onPaginate?.(page, pageSize);
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
    onPaginate?.(1, size);
  };

  const handlePrevClick = () => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  };

  const handleNextClick = (totalPages: number) => {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  };

  return {
    currentPage,
    pageSize,
    handlePageChange,
    handlePageSizeChange,
    handlePrevClick,
    handleNextClick,
  };
};
