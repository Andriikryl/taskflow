import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateTask } from '../api/tasks-api';
import type { UpdateTaskInput } from '../api/tasks-api';
import { tasksKeys } from './tasks-keys';

type UpdateTaskVariables = {
  id: string;
  projectId: string;
  data: UpdateTaskInput;
};

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: UpdateTaskVariables) =>
      updateTask(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: tasksKeys.list(variables.projectId),
      });

      queryClient.invalidateQueries({
        queryKey: tasksKeys.detail(variables.id),
      });
    },
  });
}