import { useQueries, useQuery } from '@tanstack/react-query';
import { getProjects } from '@/features/projects/api/projects-api';
import { projectsKeys } from '@/features/projects/api/projects-keys';
import { getTasks } from '../api/tasks-api';
import { tasksKeys } from './tasks-keys';

export function useTaskSummary() {
  const projects = useQuery({
    queryKey: projectsKeys.summary(),
    queryFn: ({ signal }) => getProjects(1, { limit: 100, signal }),
  });

  const counts = useQueries({
    queries: (projects.data?.data ?? []).map((project) => ({
      queryKey: tasksKeys.count(project.id),
      queryFn: async () => {
        const [all, done] = await Promise.all([
          getTasks(project.id, 1, {}, 1),
          getTasks(project.id, 1, { status: 'done' }, 1),
        ]);

        return { total: all.total, done: done.total };
      },
    })),
    combine: (results) => ({
      total: results.reduce((sum, result) => sum + (result.data?.total ?? 0), 0),
      done: results.reduce((sum, result) => sum + (result.data?.done ?? 0), 0),
      isPending: results.some((result) => result.isPending),
      isError: results.some((result) => result.isError),
    }),
  });

  return {
    total: counts.total,
    done: counts.done,
    isPending: projects.isPending || counts.isPending,
    isError: projects.isError || counts.isError,
  };
}