// libraries
import { lazy } from 'react';
// types
import type { Route } from 'types/routes';

const Profile = lazy(() => import('components/Profile'));
const Projects = lazy(() => import('components/Projects'));
const ProjectDetails = lazy(() => import('components/Projects/ProjectDetails'));
const TaskDetails = lazy(() => import('components/Tasks/TaskDetails'));

export const PATHS = {
  PROJECTS: '/',
  LOGIN: '/login',
  PROFILE: '/profile',
  PROJECT_DETAILS: '/project/:projectId',
  TASK_DETAILS: '/project/:projectId/task/:taskId',
};

export const PRIVATE_ROUTES: Route[] = [
  {
    component: Projects,
    key: 'home',
    path: PATHS.PROJECTS,
  },
  {
    component: Profile,
    key: 'profile',
    path: PATHS.PROFILE,
  },
  {
    component: ProjectDetails,
    key: 'project-details',
    path: PATHS.PROJECT_DETAILS,
  },
  {
    component: TaskDetails,
    key: 'task-details',
    path: PATHS.TASK_DETAILS,
  },
];
