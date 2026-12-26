import type { TaskFilters } from '../api/tasks-api';
export const tasksKeys = {
  all: ['tasks'] as const,

  lists: () => [...tasksKeys.all, 'list'] as const,

  list: (projectId: string, page = 1, filters: TaskFilters = {}) =>
    [...tasksKeys.lists(), { projectId, page, ...filters }] as const,

  projectLists: (projectId: string) =>
  [...tasksKeys.lists(), { projectId }] as const,

  details: () => [...tasksKeys.all, 'detail'] as const,

  detail: (id: string) =>
    [...tasksKeys.details(), id] as const,
};