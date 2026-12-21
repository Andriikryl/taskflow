import { IsIn, IsNotEmpty, IsString } from 'class-validator';
import type { TaskPriority, TaskStatus } from '../task.types.js';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsIn(['todo', 'in_progress', 'done'])
  status: TaskStatus;

  @IsIn(['low', 'medium', 'high'])
  priority: TaskPriority;

  @IsString()
  @IsNotEmpty()
  projectId: string;
}