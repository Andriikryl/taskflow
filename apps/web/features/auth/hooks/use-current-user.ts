import { useQuery } from '@tanstack/react-query';
import { ApiError } from '@/lib/api';
import { getMe } from '../api/auth-api';

export const authKeys = {
  me: ['auth', 'me'] as const,
};

export function useCurrentUser() {
  return useQuery({
    queryKey: authKeys.me,
    queryFn: async ({ signal }) => {
      try {
        return await getMe(signal);
      } catch (error) {
        // 401 здесь не ошибка, а ответ «никто не вошёл»
        if (error instanceof ApiError && error.status === 401) {
          return null;
        }
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}