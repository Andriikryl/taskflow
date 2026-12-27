import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateTask } from '../api/tasks-api';
import type {
  UpdateTaskInput,
  PaginatedTasks,
  TaskFilters,
} from '../api/tasks-api';
import { tasksKeys, tasksMutationKeys } from './tasks-keys';
import type { Task } from '../types/task';

type UpdateTaskVariables = {
  id: string;
  projectId: string;
  data: UpdateTaskInput;
};

function matchesFilters(task: Task, filters: TaskFilters) {
  return (
    (!filters.status || task.status === filters.status) &&
    (!filters.priority || task.priority === filters.priority)
  );
}

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: tasksMutationKeys.update,
    mutationFn: ({ id, data }: UpdateTaskVariables) => updateTask(id, data),

    onMutate: async (variables) => {
      const queryKey = tasksKeys.projectLists(variables.projectId);

      await queryClient.cancelQueries({ queryKey });

      // Снимок всех списков: массив пар [ключ, данные]
      const previousLists = queryClient.getQueriesData<PaginatedTasks>({
        queryKey,
      });

      for (const [key, list] of previousLists) {
        if (!list) continue;

        // Фильтры этого списка лежат в его ключе
        const filters = key[2] as TaskFilters;

        const data = list.data
          .map((task) =>
            task.id === variables.id ? { ...task, ...variables.data } : task,
          )
          .filter((task) => matchesFilters(task, filters));

        const total = list.total - (list.data.length - data.length);

        queryClient.setQueryData<PaginatedTasks>(key, {
          ...list,
          data,
          total,
          totalPages: Math.ceil(total / list.limit),
        });
      }

      return { previousLists };
    },

    onError: (_error, _variables, context) => {
      context?.previousLists.forEach(([key, list]) => {
        queryClient.setQueryData(key, list);
      });
    },

    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({ queryKey: tasksKeys.counts() });

      queryClient.invalidateQueries({
        queryKey: tasksKeys.projectLists(variables.projectId),
      });

      queryClient.invalidateQueries({
        queryKey: tasksKeys.detail(variables.id),
      });
    },
  });
}