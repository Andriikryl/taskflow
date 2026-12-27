import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deleteTask } from '../api/tasks-api';
import type { PaginatedTasks } from '../api/tasks-api';
import { tasksKeys, tasksMutationKeys } from './tasks-keys';

type DeleteTaskVariables = {
  id: string;
  projectId: string;
};

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: tasksMutationKeys.delete,
    mutationFn: ({ id }: DeleteTaskVariables) => deleteTask(id),

    onMutate: async (variables) => {
      const queryKey = tasksKeys.projectLists(variables.projectId);

      // 1. Отменяем выполняющиеся GET-запросы
      await queryClient.cancelQueries({ queryKey });

      // 2. Снимок всех списков проекта для отката
      const previousLists = queryClient.getQueriesData<PaginatedTasks>({
        queryKey,
      });

      // 3. Убираем задачу из списков, где она есть
      queryClient.setQueriesData<PaginatedTasks>({ queryKey }, (list) => {
        if (!list) return list;

        const data = list.data.filter((task) => task.id !== variables.id);

        if (data.length === list.data.length) return list;

        const total = list.total - 1;

        return {
          ...list,
          data,
          total,
          totalPages: Math.ceil(total / list.limit),
        };
      });

      return { previousLists };
    },

    onError: (_error, _variables, context) => {
      context?.previousLists.forEach(([key, list]) => {
        queryClient.setQueryData(key, list);
      });
    },

    onSuccess: (_data, variables) => {
      queryClient.removeQueries({
        queryKey: tasksKeys.detail(variables.id),
      });
    },

    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({ queryKey: tasksKeys.counts() });

      queryClient.invalidateQueries({
        queryKey: tasksKeys.projectLists(variables.projectId),
      });
    },
  });
}
