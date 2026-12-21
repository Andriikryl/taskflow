import type { TaskPriority, TaskStatus } from '../task.types.js';

export class CreateTaskDto {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  projectId: string;
}