import { useQuery } from '@tanstack/react-query';

import { getTasks } from '../api/tasks-api';
import { tasksKeys } from './tasks-keys';

export function useTasks(projectId: string) {
  return useQuery({
    queryKey: tasksKeys.list(projectId),
    queryFn: () => getTasks(projectId),
    enabled: Boolean(projectId),
    staleTime: 30000,
    gcTime: 120000,
  });
}