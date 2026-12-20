import { useQuery } from '@tanstack/react-query';

const experimentKeys = {
  all: ['query-key-lab'] as const,
  list: () => [...experimentKeys.all, 'list'] as const,
  detail: () => [...experimentKeys.all, 'detail', '123'] as const,
};

function createQueryFn(data: string) {
  return async () => {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    return {
      value: data,
      updatedAt: new Date().toLocaleTimeString(),
    };
  };
}

export function useProjectQueryExperiment() {
  const all = useQuery({
    queryKey: experimentKeys.all,
    queryFn: createQueryFn('all projects'),
  });

  const list = useQuery({
    queryKey: experimentKeys.list(),
    queryFn: createQueryFn('projects list'),
  });

  const detail = useQuery({
    queryKey: experimentKeys.detail(),
    queryFn: createQueryFn('project 123'),
  });

  return { all, list, detail };
}

export { experimentKeys };