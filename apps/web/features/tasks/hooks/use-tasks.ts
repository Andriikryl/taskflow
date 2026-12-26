import { useQuery, keepPreviousData } from '@tanstack/react-query';

import type { TaskFilters } from '../api/tasks-api';
import { tasksQueryOptions } from './tasks-query-options';

export function useTasks(
  projectId: string,
  page: number,
  filters: TaskFilters = {},
) {
  return useQuery({
    ...tasksQueryOptions(projectId, page, filters),
    enabled: Boolean(projectId),
    placeholderData: keepPreviousData,
  });
}