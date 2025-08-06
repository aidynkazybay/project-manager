// libraries
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
// constants
import { API_TAGS } from 'constants/api';
// types
import type { Project } from 'types/project';
import type { Task, TaskFile } from 'types/task';
import type { User, UserInfo } from 'types/user';

// projectApi tags
export const provideProjectListAndItemsTags = (result?: {
  projects?: Project[]
}) => {
  const projects = result?.projects ?? [];

  return [
    { type: API_TAGS.PROJECTS, id: 'LIST' },
    ...(
      projects.map((project) => (
        { type: API_TAGS.PROJECTS, id: project.id }
      ))
    ),
  ];
};

export const provideProjectTagById = (
  _result: Project,
  _error: FetchBaseQueryError,
  projectId: string,
) => [{ type: API_TAGS.PROJECTS, id: projectId }];

export const invalidateProjectsListTag = () => [
  {
    type: API_TAGS.PROJECTS,
    id: 'LIST',
  },
];

// taskApi tags
export const provideTaskListAndItemsTagsByProjectId = (
  result: Task[] | undefined,
  _error: FetchBaseQueryError,
  projectId: string,
) => {
  const tasks = result ?? [];

  return [
    { type: API_TAGS.TASKS, id: `LIST-${projectId}` },
    ...(
      tasks.map((task) => (
        { type: API_TAGS.TASKS, id: task.id }
      ))
    ),
  ];
};

export const provideTaskTagById = (
  _result: Task,
  _error: FetchBaseQueryError,
  id: string,
) => [{ type: API_TAGS.TASKS, id }];

export const invalidateTaskListByProjectId = (
  _result: unknown,
  _error: FetchBaseQueryError,
  { projectId }: { projectId: string },
) => [{ type: API_TAGS.TASKS, id: `LIST-${projectId}` }];

export const invalidateTaskById = (
  _result: unknown,
  _error: FetchBaseQueryError,
  { taskId }: { taskId: string },
) => [{ type: API_TAGS.TASKS, id: taskId }];

// taskFileApi tags
export const provideTaskFileListAndItemsTagsByTaskId = (
  result: TaskFile[] | undefined,
  _error: FetchBaseQueryError,
  taskId: string,
) => {
  const files = result ?? [];

  return [
    { type: API_TAGS.TASK_FILES, id: `LIST-${taskId}` },
    ...files.map((file) => (
      { type: API_TAGS.TASK_FILES, id: file.id }
    )),
  ];
};

export const invalidateTaskFilesListTagByTaskId = (
  _result: unknown,
  _error: FetchBaseQueryError,
  { taskId }: { taskId: string },
) => [{ type: API_TAGS.TASK_FILES, id: `LIST-${taskId}` }];

export const invalidateTaskFileAndListTags = (
  _result: unknown,
  _error: FetchBaseQueryError,
  { taskId, fileId }: { taskId: string; fileId: string },
) => [{ type: API_TAGS.TASK_FILES, id: fileId }, { type: API_TAGS.TASK_FILES, id: `LIST-${taskId}` }];

// userApi tags
export const provideUserListAndItemsTags = (result: User[] = []) => [
  { type: API_TAGS.USERS, id: 'LIST' },
  ...result.map((user) => (
    { type: API_TAGS.USERS, id: user.id }
  )),
];

export const provideUserTagById = (
  _result: UserInfo,
  _error: FetchBaseQueryError,
  userId: string,
) => [{ type: API_TAGS.USERS, id: userId }];

export const invalidateUserTagById = (
  _result: unknown,
  _error: FetchBaseQueryError,
  params: { userId: string },
) => [{ type: API_TAGS.USERS, id: params.userId }];
