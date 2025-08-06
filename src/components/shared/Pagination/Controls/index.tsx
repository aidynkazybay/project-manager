// libraries
import type { FC } from 'react';
// components
import PaginationControlsButton from 'components/shared/Pagination/Controls/Button';
import PaginationControlsPages from 'components/shared/Pagination/Controls/Pages';
// helpers
import { getPaginationPages } from 'helpers/pagination';
// static
import ArrowNextIcon from 'assets/icons/arrow_next.svg?react';
import ArrowPrevIcon from 'assets/icons/arrow_prev.svg?react';
// types
import type { PaginationPage } from 'types/pagination';

type PaginationControlsProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPrevClick: () => void;
  onNextClick: () => void;
};

const PaginationControls: FC<PaginationControlsProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  onNextClick,
  onPrevClick,
}) => {
  const pages: PaginationPage[] = getPaginationPages(currentPage, totalPages);

  return (
    <div className="pagination-controls">
      <PaginationControlsButton
        disabled={currentPage === 1}
        onClick={onPrevClick}
      >
        <ArrowPrevIcon className="pagination-arrow prev" />
      </PaginationControlsButton>

      <PaginationControlsPages
        currentPage={currentPage}
        onPageChange={onPageChange}
        pages={pages}
      />

      <PaginationControlsButton
        disabled={currentPage === totalPages}
        onClick={onNextClick}
      >
        <ArrowNextIcon className="pagination-arrow next" />
      </PaginationControlsButton>
    </div>
  );
};

export default PaginationControls;
