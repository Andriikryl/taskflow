import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { linksKeys } from '@/features/links/hooks/use-links';
import { authKeys } from '@/features/auth/hooks/use-current-user';
import { ApiError } from './api';

export function createQueryClient() {
  function handleError(error: Error) {
    if (error instanceof ApiError && error.status === 401) {
      queryClient.setQueryData(authKeys.me, null);
      queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== 'auth',
      });
    }
  }

  const queryClient: QueryClient = new QueryClient({
    queryCache: new QueryCache({ onError: handleError }),
    mutationCache: new MutationCache({
      onError: handleError,
      // после любого изменения ссылки могли поменяться
      onSuccess: () => queryClient.invalidateQueries({ queryKey: linksKeys.all }),
    }),
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        retry: (failureCount, error) => {
          const isClientError =
            error instanceof ApiError && error.status < 500;

          return !isClientError && failureCount < 3;
        },
      },
    },
  });

  return queryClient;
}