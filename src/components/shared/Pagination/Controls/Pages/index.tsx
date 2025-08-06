// libraries
import type { FC } from 'react';
// components
import PaginationControlsButton from 'components/shared/Pagination/Controls/Button';
// constants
import { PAGINATION_ELLIPSIS } from 'constants/pagination';
// types
import type { PaginationPage } from 'types/pagination';

type PaginationControlsPagesProps = {
  currentPage: number;
  pages: PaginationPage[];
  onPageChange: (page: number) => void;
};

const PaginationControlsPages: FC<PaginationControlsPagesProps> = ({
  currentPage,
  pages,
  onPageChange,
}) => {
  const renderControlsPages = (page: PaginationPage, index: number, arr: PaginationPage[]) => {
    if (page === PAGINATION_ELLIPSIS) {
      const prev = arr[index - 1];
      const next = arr[index + 1];
      const key = `dots-${prev ?? 'start'}-${next ?? 'end'}-${index}`;

      return (
        <span key={key} className="pagination-dots">
          {PAGINATION_ELLIPSIS}
        </span>
      );
    }

    return (
      <PaginationControlsButton
        key={page}
        active={page === currentPage}
        onClick={() => onPageChange(page)}
      >
        {page}
      </PaginationControlsButton>
    );
  };

  return pages.map((
    page: PaginationPage,
    index: number,
    arr: PaginationPage[],
  ) => renderControlsPages(page, index, arr));
};

export default PaginationControlsPages;
