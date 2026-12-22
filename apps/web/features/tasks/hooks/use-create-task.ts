import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createTask } from '../api/tasks-api';
import type { CreateTaskInput } from '../api/tasks-api';
import { tasksKeys } from './tasks-keys';

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTaskInput) => createTask(data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: tasksKeys.list(variables.projectId),
      });
    },
  });
}