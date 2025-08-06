export type Project = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
};

export type GetProjectsResponse = {
  projects: Project[];
  totalPages: number;
  total: number;
};

export type GetProjectsParams = {
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
};
