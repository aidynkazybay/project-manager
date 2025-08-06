// libraries
import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
// constants
import { PATHS } from 'constants/routes';
// hooks
import { useGetProjectByIdQuery } from 'store/services/projectApi';
import { useGetTaskByIdQuery } from 'store/services/taskApi';

type UseBreadcrumbsReturn = {
  label: string;
  path?: string;
};

export const useBreadcrumbs = (): UseBreadcrumbsReturn[] => {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);

  const projectIndex = segments.indexOf('project');
  const taskIndex = segments.indexOf('task');

  const projectId = projectIndex > -1 ? segments[projectIndex + 1] : null;
  const taskId = taskIndex > -1 ? segments[taskIndex + 1] : null;

  const { data: project } = useGetProjectByIdQuery(projectId!, { skip: !projectId });
  const { data: task } = useGetTaskByIdQuery(taskId!, { skip: !taskId });

  return useMemo(() => {
    const entityMap = {
      project: {
        id: projectId,
        label: project?.name ?? 'Проект',
      },
      task: {
        id: taskId,
        label: task?.title ?? 'Задача',
      },
    } as const;

    const skipIndices = new Set(Object
      .entries(entityMap)
      .map(([key]) => segments.indexOf(key))
      .filter((i) => i > -1)
      .map((i) => i + 1));

    const breadcrumbs: UseBreadcrumbsReturn[] = [
      {
        label: 'Все проекты',
        path: PATHS.PROJECTS,
      },
    ];

    let currentPath = '';

    segments.forEach((segment, i) => {
      if (skipIndices.has(i)) {
        return;
      }

      currentPath += `/${segment}`;

      const entity = entityMap[segment as keyof typeof entityMap];

      if (entity?.id) {
        currentPath += `/${entity.id}`;
      }

      const label = entity?.label ?? segment.charAt(0).toUpperCase() + segment.slice(1);

      breadcrumbs.push({ label, path: currentPath });
    });

    return breadcrumbs;
  }, [
    project,
    projectId,
    segments,
    task,
    taskId,
  ]);
};
