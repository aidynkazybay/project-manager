// constants
import { ENDPOINTS } from 'constants/api';
// config
import {
  invalidateTaskById,
  invalidateTaskListByProjectId,
  provideTaskListAndItemsTagsByProjectId,
  provideTaskTagById,
} from 'store/config';
// services
import { api } from 'store/services/api';
// types
import type {
  AddTaskCommentParams,
  CreateTaskParams,
  Task,
  TaskComment,
  UpdateTaskAssigneeParams,
  UpdateTaskStatusOptimisticParams,
  UpdateTaskStatusParams,
} from 'types/task';

export const taskApi = api.injectEndpoints({
  endpoints: (build) => (
    {
      getTasks: build.query<Task[], string>({
        query: (projectId) => `${ENDPOINTS.PROJECTS}/${projectId}/${ENDPOINTS.TASKS}`,
        providesTags: provideTaskListAndItemsTagsByProjectId,
      }),

      getTaskById: build.query<Task, string>({
        query: (id) => `${ENDPOINTS.TASKS}/${id}`,
        providesTags: provideTaskTagById,
      }),

      createTask: build.mutation<Task, CreateTaskParams>({
        query: ({ projectId, ...body }) => (
          {
            url: `${ENDPOINTS.PROJECTS}/${projectId}/${ENDPOINTS.TASKS}`,
            method: 'POST',
            body,
          }
        ),
        invalidatesTags: invalidateTaskListByProjectId,
      }),

      updateTaskStatus: build.mutation<Task, UpdateTaskStatusParams>({
        query: ({ taskId, ...body }) => (
          {
            url: `${ENDPOINTS.TASKS}/${taskId}`,
            method: 'PATCH',
            body,
          }
        ),
        invalidatesTags: invalidateTaskById,
      }),

      updateTaskStatusOptimistic: build.mutation<Task, UpdateTaskStatusOptimisticParams>(
        {
          query: ({ taskId, status }) => (
            {
              url: `${ENDPOINTS.TASKS}/${taskId}`,
              method: 'PATCH',
              body: { status },
            }
          ),
          onQueryStarted: async (
            { taskId, projectId, status },
            { dispatch, queryFulfilled },
          ) => {
            const patchResult = dispatch(
              taskApi.util.updateQueryData(
                'getTasks',
                projectId,
                (draftTasks) => {
                  const task = draftTasks.find((draftTask) => draftTask.id
                    === taskId);

                  if (task) {
                    task.status = status;
                  }
                },
              ),
            );

            try {
              await queryFulfilled;
            } catch {
              patchResult.undo();
            }
          },
          invalidatesTags: invalidateTaskById,
        },
      ),

      updateTaskAssignee: build.mutation<Task, UpdateTaskAssigneeParams>({
        query: ({ taskId, ...body }) => (
          {
            url: `${ENDPOINTS.TASKS}/${taskId}`,
            method: 'PATCH',
            body,
          }
        ),
        invalidatesTags: invalidateTaskById,
      }),

      addTaskComment: build.mutation<TaskComment, AddTaskCommentParams>({
        query: ({ taskId, ...body }) => (
          {
            url: `${ENDPOINTS.TASKS}/${taskId}/${ENDPOINTS.COMMENTS}`,
            method: 'POST',
            body,
          }
        ),
        invalidatesTags: invalidateTaskById,
      }),
    }
  ),
});

export const {
  useGetTasksQuery,
  useGetTaskByIdQuery,
  useCreateTaskMutation,
  useUpdateTaskStatusMutation,
  useUpdateTaskStatusOptimisticMutation,
  useUpdateTaskAssigneeMutation,
  useAddTaskCommentMutation,
} = taskApi;
