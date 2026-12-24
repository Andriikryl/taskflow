export const projectsKeys = {
  all: ['projects'] as const,

  lists: () => [...projectsKeys.all, 'list'] as const,

  list: (filters?: { status?: string }) =>
    [...projectsKeys.lists(), filters] as const,

  infiniteList: () => [...projectsKeys.lists(), 'infinite'] as const,

  details: () => [...projectsKeys.all, 'detail'] as const,

  detail: (id: string) =>
    [...projectsKeys.details(), id] as const,
};