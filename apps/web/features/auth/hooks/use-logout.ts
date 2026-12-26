import { useMutation, useQueryClient } from '@tanstack/react-query';
import { logout } from '../api/auth-api';
import { authKeys } from './use-current-user';

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.setQueryData(authKeys.me, null);
      queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== 'auth',
      });
    },
  });
}