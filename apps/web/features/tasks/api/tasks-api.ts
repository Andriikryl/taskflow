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

export type TaskFilters = {
  status?: TaskStatus;
  priority?: TaskPriority;
};

export function getTasks(
  projectId: string,
  page = 1,
  filters: TaskFilters = {},
  limit = 5,
) {
  const params = new URLSearchParams({
    projectId,
    page: String(page),
    limit: String(limit),
  });

  if (filters.status) params.set('status', filters.status);
  if (filters.priority) params.set('priority', filters.priority);

  return apiFetch<PaginatedTasks>(`/tasks?${params}`);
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

export function getTask(id: string, signal?: AbortSignal) {
  return apiFetch<Task>(`/tasks/${id}`, { signal });
}