// constants
import { PAGINATION_ELLIPSIS } from 'constants/pagination';
// types
import type { PaginationPage } from 'types/pagination';

export const getPaginationPages = (
  currentPage: number,
  totalPages: number,
  siblingCount: number = 1,
): PaginationPage[] => {
  const pages: PaginationPage[] = [];

  const firstPage = 1;
  const lastPage = totalPages;

  const left = Math.max(firstPage + 1, currentPage - siblingCount);
  const right = Math.min(lastPage - 1, currentPage + siblingCount);

  pages.push(firstPage);

  if (left > firstPage + 1) {
    pages.push(PAGINATION_ELLIPSIS);
  }

  for (let i = left; i <= right; i++) {
    pages.push(i);
  }

  if (right < lastPage - 1) {
    pages.push(PAGINATION_ELLIPSIS);
  }

  if (totalPages > 1) {
    pages.push(lastPage);
  }

  return pages;
};
