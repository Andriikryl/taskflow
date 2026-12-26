import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { Task } from '../types/task';

import { getTask, type PaginatedTasks } from '../api/tasks-api';
import { tasksKeys } from './tasks-keys';

export function useTask(id: string, enabled: boolean) {
  const queryClient = useQueryClient();

  return useQuery<Task>({
    queryKey: tasksKeys.detail(id),
    queryFn: ({ signal }) => getTask(id, signal),
    enabled,
    staleTime: 30_000,

    // Пока идёт запрос, берём задачу из уже загруженных списков
    placeholderData: () =>
      queryClient
        .getQueriesData<PaginatedTasks>({ queryKey: tasksKeys.lists() })
        .flatMap(([, list]) => list?.data ?? [])
        .find((task) => task.id === id),
  });
}