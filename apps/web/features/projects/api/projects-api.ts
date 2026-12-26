import { apiFetch } from '@/lib/api';
import type { Project } from '@/types/project';

export type UpdateProjectInput = {
  name?: string;
  description?: string;
};

export type PaginatedProjects = {
  data: Project[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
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

type GetProjectsOptions = {
  search?: string;
  limit?: number;
  signal?: AbortSignal;
};

export function getProjects(
  page = 1,
  { search = '', limit = 5, signal }: GetProjectsOptions = {},
) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (search) params.set('search', search);

  return apiFetch<PaginatedProjects>(`/projects?${params}`, { signal });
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