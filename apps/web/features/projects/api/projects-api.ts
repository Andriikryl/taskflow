import { apiFetch } from '@/lib/api';
import type { Project } from '@/types/project';

export type UpdateProjectInput = {
  name?: string;
  description?: string;
};

export function updateProject(
  id: string,
  data: UpdateProjectInput,
) {
  return apiFetch<Project>(`/projects/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export function deleteProject(id: string) {
  return apiFetch<Project>(`/projects/${id}`, {
    method: 'DELETE',
  });
}

export type CreateProjectInput = {
  name: string;
  description: string;
};

export function getProjects() {
  return apiFetch<Project[]>('/projects');
}

export function createProject(data: CreateProjectInput) {
  return apiFetch<Project>('/projects', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export function getProject(id: string) {
  return apiFetch<Project>(`/projects/${id}`);
}