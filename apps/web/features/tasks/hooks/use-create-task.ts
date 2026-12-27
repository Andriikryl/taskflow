
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createTask } from '../api/tasks-api';
import type {
  CreateTaskInput,
  PaginatedTasks,
} from '../api/tasks-api';
import { tasksKeys, tasksMutationKeys } from './tasks-keys';
import type { Task } from '../types/task';

type CreateTaskContext = {
  previousTasks: PaginatedTasks | undefined;
  optimisticTaskId: string;
};
export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation<
    Task,
    Error,
    CreateTaskInput,
    CreateTaskContext
  >({
    mutationKey: tasksMutationKeys.create,
    mutationFn: (data: CreateTaskInput) => createTask(data),

    onMutate: async (variables) => {
      const queryKey = tasksKeys.list(variables.projectId);

      await queryClient.cancelQueries({ queryKey });

      const previousTasks =
        queryClient.getQueryData<PaginatedTasks>(queryKey);

      const optimisticTaskId = `temp-${crypto.randomUUID()}`;

      const optimisticTask: Task = {
        id: optimisticTaskId,
        projectId: variables.projectId,
        title: variables.title,
        description: variables.description,
        status: variables.status,
        priority: variables.priority,
      };

      queryClient.setQueryData<PaginatedTasks>(queryKey, (oldData) => {
        if (!oldData) return oldData;

        return {
          ...oldData,
          data: [...oldData.data, optimisticTask],
          total: oldData.total + 1,
          totalPages: Math.ceil((oldData.total + 1) / oldData.limit),
        };
      });

      return { previousTasks, optimisticTaskId };
    },

    onError: (_error, variables, context) => {
      if (!context) return;

      queryClient.setQueryData(
        tasksKeys.list(variables.projectId),
        context.previousTasks,
      );
    },

    onSuccess: (createdTask, variables, context) => {
      if (!context) return;

      const queryKey = tasksKeys.list(variables.projectId);

      queryClient.setQueryData<PaginatedTasks>(queryKey, (oldData) => {
        if (!oldData) return oldData;

        return {
          ...oldData,
          data: oldData.data.map((task) =>
            task.id === context.optimisticTaskId ? createdTask : task,
          ),
        };
      });
    },

    onSettled: (_, __, variables) => {
      queryClient.invalidateQueries({ queryKey: tasksKeys.counts() });

      queryClient.invalidateQueries({
        queryKey: tasksKeys.list(variables.projectId),
      });
    },
  });
}
