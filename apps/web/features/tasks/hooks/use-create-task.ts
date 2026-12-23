
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createTask } from '../api/tasks-api';
import type { CreateTaskInput } from '../api/tasks-api';
import { tasksKeys } from './tasks-keys';
import type { Task } from '../types/task';

type CreateTaskContext = {
  previousTasks: Task[] | undefined;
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
    mutationFn: (data: CreateTaskInput) => createTask(data),

    onMutate: async (variables) => {
      const queryKey = tasksKeys.list(variables.projectId);

      await queryClient.cancelQueries({ queryKey });

      const previousTasks = queryClient.getQueryData<Task[]>(queryKey);

      const optimisticTaskId = `temp-${crypto.randomUUID()}`;

      const optimisticTask: Task = {
        id: optimisticTaskId,
        projectId: variables.projectId,
        title: variables.title,
        description: variables.description,
        status: variables.status,
        priority: variables.priority,
      };

      queryClient.setQueryData<Task[]>(queryKey, (oldTasks) => [
        ...(oldTasks ?? []),
        optimisticTask,
      ]);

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

      queryClient.setQueryData<Task[]>(queryKey, (oldTasks) => {
        if (!oldTasks) return [createdTask];

        return oldTasks.map((task) =>
          task.id === context.optimisticTaskId
            ? createdTask
            : task,
        );
      });
    },

    onSettled: (_, __, variables) => {
      queryClient.invalidateQueries({
        queryKey: tasksKeys.list(variables.projectId),
      });
    },
  });
}
