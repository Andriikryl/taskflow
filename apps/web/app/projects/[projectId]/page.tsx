import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { projectsKeys } from '@/features/projects/api/projects-keys';
import { ProjectDetails } from '@/features/projects/components/project-details';
import type { PaginatedTasks } from '@/features/tasks/api/tasks-api';
import { tasksKeys } from '@/features/tasks/hooks/tasks-keys';
import { serverFetch } from '@/lib/server-api';
import type { Project } from '@/types/project';

import { createLoader, type SearchParams } from 'nuqs/server';
import { taskSearchParams } from '@/features/tasks/search-params';

const loadTaskSearchParams = createLoader(taskSearchParams);

type ProjectPageProps = {
  params: Promise<{
    projectId: string;
  }>;
  searchParams: Promise<SearchParams>;
};

export default async function ProjectPage({ params, searchParams }: ProjectPageProps) {
  const { projectId } = await params;
  const { page, status, priority } = await loadTaskSearchParams(searchParams);
  const filters = {
    status: status ?? undefined,
    priority: priority ?? undefined,
  };

  const query = new URLSearchParams({
    projectId,
    page: String(page),
    limit: '5',
  });
  if (status) query.set('status', status);
  if (priority) query.set('priority', priority);
  const queryClient = new QueryClient();

  // Ошибки предзагрузки не критичны: браузер запросит данные сам
  await Promise.all([
    queryClient
      .query({
        queryKey: projectsKeys.detail(projectId),
        queryFn: () => serverFetch<Project>(`/projects/${projectId}`),
      })
      .catch(() => { }),
    queryClient
      .query({
        queryKey: tasksKeys.list(projectId, page, filters),
        queryFn: () => serverFetch<PaginatedTasks>(`/tasks?${query}`),
      })
      .catch(() => { }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProjectDetails projectId={projectId} />
    </HydrationBoundary>
  );
}
