import {
  useQuery,
  keepPreviousData,
} from '@tanstack/react-query';

import { getTasks } from '../api/tasks-api';
import { tasksKeys } from './tasks-keys';

export function useTasks(projectId: string, page: number) {
  return useQuery({
    queryKey: tasksKeys.list(projectId, page),
    queryFn: () => getTasks(projectId, page),
    enabled: Boolean(projectId),
    staleTime: 30000,
    gcTime: 120000,
    placeholderData: keepPreviousData,
  });
}