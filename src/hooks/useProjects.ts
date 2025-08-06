// libraries
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
// constants
import { DEFAULT_PAGE_SIZE } from 'constants/pagination';
// hooks
import { useGetProjectsQuery } from 'store/services/projectApi';
// types
import type { GetProjectsParams, Project } from 'types/project';

type UseProjectsReturn = {
  isLoading: boolean;
  projects: Project[];
  totalPages: number;
  handlePaginate: (page: number, limit: number) => void;
};

export const useProjects = (): UseProjectsReturn => {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';

  const [pagination, setPagination] = useState({
    page: 1,
    limit: DEFAULT_PAGE_SIZE,
  });

  const queryParams: GetProjectsParams = useMemo(() => ({
    page: pagination.page,
    limit: pagination.limit,
    sort: 'name',
    search,
  }), [pagination, search]);

  const { data, isLoading } = useGetProjectsQuery(queryParams);

  const { projects = [], totalPages = 1 } = data || {};

  const handlePaginate = (page: number, limit: number) => {
    setPagination({ page, limit });
  };

  return {
    isLoading,
    projects,
    totalPages,
    handlePaginate,
  };
};
