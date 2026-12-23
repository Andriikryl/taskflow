export const tasksKeys = {
  all: ['tasks'] as const,

  lists: () => [...tasksKeys.all, 'list'] as const,

  list: (projectId: string, page = 1) =>
    [...tasksKeys.lists(), { projectId, page }] as const,

  details: () => [...tasksKeys.all, 'detail'] as const,

  detail: (id: string) =>
    [...tasksKeys.details(), id] as const,
};