// constants
import { ENDPOINTS } from 'constants/api';
// config
import { invalidateProjectsListTag, provideProjectListAndItemsTags, provideProjectTagById } from 'store/config';
// services
import { api } from 'store/services/api';
// types
import type { AddProjectParams } from 'components/Projects/AddProjectForm/types';
import type { GetProjectsParams, GetProjectsResponse, Project } from 'types/project';

export const projectApi = api.injectEndpoints({
  endpoints: (build) => (
    {
      getProjects: build.query<GetProjectsResponse, GetProjectsParams>({
        query: (params) => (
          {
            url: ENDPOINTS.PROJECTS,
            params,
          }
        ),
        providesTags: provideProjectListAndItemsTags,
      }),

      getProjectById: build.query<Project, string>({
        query: (projectId) => `${ENDPOINTS.PROJECTS}/${projectId}`,
        providesTags: provideProjectTagById,
      }),

      addProject: build.mutation<Project, AddProjectParams>({
        query: (body) => (
          {
            url: ENDPOINTS.PROJECTS,
            method: 'POST',
            body,
          }
        ),
        invalidatesTags: invalidateProjectsListTag,
      }),
    }
  ),
});

export const {
  useGetProjectsQuery,
  useGetProjectByIdQuery,
  useAddProjectMutation,
} = projectApi;
