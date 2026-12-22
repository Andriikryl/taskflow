import { useQuery } from '@tanstack/react-query';

import { getProject } from '../api/projects-api';

export function useProject(id: string) {
  return useQuery({
    queryKey: ['projects', 'detail', id],
    queryFn: () => getProject(id),
    enabled: Boolean(id),
  });
}