export const getProjectDetailsPath = (projectId: string) => `/project/${projectId}`;

export const getTaskDetailsPath = (
  projectId: string,
  taskId: string,
) => `/project/${projectId}/task/${taskId}`;
