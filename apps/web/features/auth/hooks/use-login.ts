import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type Credentials, login, register } from '../api/auth-api';
import { authKeys } from './use-current-user';

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      isNew,
      ...credentials
    }: Credentials & { isNew: boolean }) => {
      if (isNew) {
        await register(credentials);
      }
      return login(credentials);
    },
    onSuccess: (user) => {
      // Убираем данные предыдущего пользователя
      queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== 'auth',
      });
      queryClient.setQueryData(authKeys.me, user);
    },
  });
}