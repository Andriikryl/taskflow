'use client';

import { Button } from '@/components/ui/button';
import { useCurrentUser } from '../hooks/use-current-user';
import { AuthForm } from './auth-form';

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { data: user, isPending, isError, refetch } = useCurrentUser();

  if (isPending) {
    return <p className="p-6 text-sm text-muted-foreground">Loading...</p>;
  }

  if (user === undefined && isError) {
    return (
      <div className="space-y-3 p-6">
        <p className="text-sm text-destructive">Server is unavailable.</p>
        <Button onClick={() => refetch()}>Try again</Button>
      </div>
    );
  }

  return user ? children : <AuthForm />;
}