import { useQuery } from '@tanstack/react-query';

import { getProject } from '../api/projects-api';
import { projectsKeys } from '../api/projects-keys';

export function useProjectName(projectId = '') {
  return useQuery({
    queryKey: projectsKeys.detail(projectId),
    queryFn: () => getProject(projectId),
    enabled: Boolean(projectId),
    select: (project) => project.name,
  });
}