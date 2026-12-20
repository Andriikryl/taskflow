import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import {
  createProject,
  getProjects,
  type CreateProjectInput,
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