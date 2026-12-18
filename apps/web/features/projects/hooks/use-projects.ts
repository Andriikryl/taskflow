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

export const projectsQueryKey = ['projects'];

export function useProjects() {
  return useQuery({
    queryKey: projectsQueryKey,
    queryFn: getProjects,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateProjectInput) => createProject(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectsQueryKey,
      });
    },
  });
}