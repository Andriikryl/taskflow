import type { TaskPriority, TaskStatus } from '../task.types.js';

export class UpdateTaskDto {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
}