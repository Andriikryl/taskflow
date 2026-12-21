import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import {
  createProject,
  deleteProject,
  getProjects,
  updateProject,
  type CreateProjectInput,
  type UpdateProjectInput,
} from '../api/projects-api';

import { projectsKeys } from '../api/projects-keys';

export function useProjects() {
  return useQuery({
    queryKey: projectsKeys.list(),
    queryFn: getProjects,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateProjectInput) => createProject(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectsKeys.lists(),
      });
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateProjectInput;
    }) => updateProject(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectsKeys.lists(),
      });
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteProject(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectsKeys.lists(),
      });
    },
  });
}