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

type ProjectPageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { projectId } = await params;
  const queryClient = new QueryClient();

  // Ошибки предзагрузки не критичны: браузер запросит данные сам
  await Promise.all([
    queryClient
      .query({
        queryKey: projectsKeys.detail(projectId),
        queryFn: () => serverFetch<Project>(`/projects/${projectId}`),
      })
      .catch(() => {}),
    queryClient
      .query({
        queryKey: tasksKeys.list(projectId),
        queryFn: () =>
          serverFetch<PaginatedTasks>(
            `/tasks?projectId=${projectId}&page=1&limit=5`,
          ),
      })
      .catch(() => {}),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProjectDetails projectId={projectId} />
    </HydrationBoundary>
  );
}
