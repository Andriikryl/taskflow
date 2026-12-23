import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateTask } from '../api/tasks-api';
import type {
  UpdateTaskInput,
  PaginatedTasks,
} from '../api/tasks-api';
import { tasksKeys } from './tasks-keys';
import type { Task } from '../types/task';

type UpdateTaskVariables = {
  id: string;
  projectId: string;
  data: UpdateTaskInput;
};
type UpdateTaskContext = {
  previousTasks: PaginatedTasks | undefined;
};

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: UpdateTaskVariables) =>
      updateTask(id, data),

    onMutate: async (variables) => {
      const queryKey = tasksKeys.list(variables.projectId);

      // 1. Отменяем выполняющиеся GET-запросы
      await queryClient.cancelQueries({
        queryKey,
      });

      // 2. Сохраняем предыдущий список задач
      const previousTasks =
        queryClient.getQueryData<PaginatedTasks>(queryKey);

      // 3. Оптимистично обновляем кэш
      queryClient.setQueryData<PaginatedTasks>(queryKey, (oldData) => {
        if (!oldData) return oldData;

        return {
          ...oldData,
          data: oldData.data.map((task) =>
            task.id === variables.id
              ? { ...task, ...variables.data }
              : task,
          ),
        };
      });

      // 4. Возвращаем контекст для возможного rollback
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
        queryKey: tasksKeys.list(variables.projectId),
      });

      queryClient.invalidateQueries({
        queryKey: tasksKeys.detail(variables.id),
      });
    },
  });
}