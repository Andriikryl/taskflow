'use client';

import { Button } from '@/components/ui/button';
import { useLogout } from '../hooks/use-logout';

export function LogoutButton() {
  const logoutMutation = useLogout();

  return (
    <Button
      variant="outline"
      size="sm"
      disabled={logoutMutation.isPending}
      onClick={() => logoutMutation.mutate()}
    >
      Sign out
    </Button>
  );
}