import { apiFetch } from '@/lib/api';
import type { Task, TaskStatus, TaskPriority } from '../types/task';

export type CreateTaskInput = {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  projectId: string;
};

export type UpdateTaskInput = {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
};

export function getTasks(
  projectId: string,
  page = 1,
  limit = 5,
) {
  return apiFetch<PaginatedTasks>(
    `/tasks?projectId=${projectId}&page=${page}&limit=${limit}`,
  );
}

export function createTask(data: CreateTaskInput) {
  return apiFetch<Task>('/tasks', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export type PaginatedTasks = {
  data: Task[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export function updateTask(id: string, data: UpdateTaskInput) {
  return apiFetch<Task>(`/tasks/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export function deleteTask(id: string) {
  return apiFetch<Task>(`/tasks/${id}`, {
    method: 'DELETE',
  });
}