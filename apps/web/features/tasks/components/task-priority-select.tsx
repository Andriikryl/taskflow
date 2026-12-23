
'use client';

import { useUpdateTask } from '../hooks/use-update-task';
import type { Task, TaskPriority } from '../types/task';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type TaskPrioritySelectProps = {
  task: Task;
};

export function TaskPrioritySelect({ task }: TaskPrioritySelectProps) {
  const updateTask = useUpdateTask();

  function handlePriorityChange(value: TaskPriority | null) {
    if (!value) return;

    updateTask.mutate({
      id: task.id,
      projectId: task.projectId,
      data: {
        priority: value,
      },
    });
  }

  return (
    <Select
      value={task.priority}
      onValueChange={handlePriorityChange}
      disabled={updateTask.isPending}
    >
      <SelectTrigger className="w-[120px]">
        <SelectValue placeholder="Priority" />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="low">Low</SelectItem>
        <SelectItem value="medium">Medium</SelectItem>
        <SelectItem value="high">High</SelectItem>
      </SelectContent>
    </Select>
  );
}
