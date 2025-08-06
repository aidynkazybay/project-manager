// constants
import { ENDPOINTS } from 'constants/api';
// config
import {
  invalidateTaskFileAndListTags,
  invalidateTaskFilesListTagByTaskId,
  provideTaskFileListAndItemsTagsByTaskId,
} from 'store/config';
// services
import { api } from 'store/services/api';
// types
import type {
  AddTaskFilesParams,
  DeleteFileParams,
  DeleteFileResponse,
  TaskFile,
} from 'types/task';

export const taskFileApi = api.injectEndpoints({
  endpoints: (build) => (
    {
      getTaskFiles: build.query<TaskFile[], string>({
        query: (taskId) => `${ENDPOINTS.TASKS}/${taskId}/${ENDPOINTS.FILES}`,
        providesTags: provideTaskFileListAndItemsTagsByTaskId,
      }),

      uploadTaskFile: build.mutation<TaskFile, AddTaskFilesParams>({
        query: ({ taskId, formData }) => (
          {
            url: `${ENDPOINTS.TASKS}/${taskId}/${ENDPOINTS.FILES}`,
            method: 'POST',
            body: formData,
          }
        ),
        invalidatesTags: invalidateTaskFilesListTagByTaskId,
      }),

      downloadTaskFile: build.query<string, string>({
        query: (filename) => (
          {
            url: `${ENDPOINTS.FILES}/${filename}`,
            responseHandler: async (response) => {
              const blob = await response.blob();

              return URL.createObjectURL(blob);
            },
          }
        ),
      }),

      deleteTaskFile: build.mutation<DeleteFileResponse, DeleteFileParams>({
        query: ({ taskId, fileId }) => (
          {
            url: `${ENDPOINTS.TASKS}/${taskId}/${ENDPOINTS.FILES}/${fileId}`,
            method: 'DELETE',
          }
        ),
        invalidatesTags: invalidateTaskFileAndListTags,
      }),
    }
  ),
});

export const {
  useGetTaskFilesQuery,
  useUploadTaskFileMutation,
  useLazyDownloadTaskFileQuery,
  useDeleteTaskFileMutation,
} = taskFileApi;
