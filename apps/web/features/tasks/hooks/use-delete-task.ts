import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deleteTask } from '../api/tasks-api';
import { tasksKeys } from './tasks-keys';

type DeleteTaskVariables = {
  id: string;
  projectId: string;
};

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: DeleteTaskVariables) => deleteTask(id),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: tasksKeys.list(variables.projectId),
      });

      queryClient.removeQueries({
        queryKey: tasksKeys.detail(variables.id),
      });
    },
  });
}