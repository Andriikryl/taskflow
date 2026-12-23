import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deleteTask } from '../api/tasks-api';
import { tasksKeys } from './tasks-keys';
import type { PaginatedTasks } from '../api/tasks-api';
import type { Task } from '../types/task';
type DeleteTaskVariables = {
  id: string;
  projectId: string;
};

type DeleteTaskContext = {
  previousTasks: PaginatedTasks | undefined;
};

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: DeleteTaskVariables) => deleteTask(id),

    onMutate: async (variables) => {
      const queryKey = tasksKeys.list(variables.projectId);

      // 1. Отменяем выполняющиеся GET-запросы
      await queryClient.cancelQueries({ queryKey });

      // 2. Сохраняем предыдущий объект пагинации
      const previousTasks =
        queryClient.getQueryData<PaginatedTasks>(queryKey);

      // 3. Оптимистично удаляем задачу
      queryClient.setQueryData<PaginatedTasks>(queryKey, (oldData) => {
        if (!oldData) return oldData;

        const newTotal = Math.max(0, oldData.total - 1);

        return {
          ...oldData,
          data: oldData.data.filter((task) => task.id !== variables.id),
          total: newTotal,
          totalPages: Math.ceil(newTotal / oldData.limit),
        };
      });

      // 4. Возвращаем данные для rollback
      return { previousTasks };
    },

    onError: (_error, variables, context) => {
      if (!context) return;

      queryClient.setQueryData<PaginatedTasks>(
        tasksKeys.list(variables.projectId),
        context.previousTasks,
      );
    },

    onSettled: (_, __, variables) => {
      queryClient.invalidateQueries({
        queryKey: [...tasksKeys.lists(), { projectId: variables.projectId }],
      });
    },
    onSuccess: (_, variables) => {
      queryClient.removeQueries({
        queryKey: tasksKeys.detail(variables.id),
      });
    },
  });

}