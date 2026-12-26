import { queryOptions } from '@tanstack/react-query';

import { getTasks, type TaskFilters } from '../api/tasks-api';
import { tasksKeys } from './tasks-keys';

export function tasksQueryOptions(
  projectId: string,
  page = 1,
  filters: TaskFilters = {},
) {
  return queryOptions({
    queryKey: tasksKeys.list(projectId, page, filters),
    queryFn: () => getTasks(projectId, page, filters),
    staleTime: 30_000,
    gcTime: 120_000,
  });
}