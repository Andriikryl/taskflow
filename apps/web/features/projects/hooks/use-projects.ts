import {
  useMutation,
  useQuery,
  useInfiniteQuery,
  useQueryClient,
  keepPreviousData,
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
    queryFn: () => getProjects(),
  });
}

export function useInfiniteProjects(search = '') {
  return useInfiniteQuery({
    queryKey: projectsKeys.infiniteList(search),

    queryFn: ({ pageParam, signal }) =>
      getProjects(pageParam, { search, signal }),

    placeholderData: keepPreviousData,

    initialPageParam: 1,

    getNextPageParam: (lastPage) => {
      if (lastPage.page >= lastPage.totalPages) {
        return undefined;
      }

      return lastPage.page + 1;
    },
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