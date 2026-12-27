'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';
import { AuthGate } from '@/features/auth/components/auth-gate';
import { createQueryClient } from '@/lib/query-client';
import { SyncStatus } from '@/features/tasks/components/sync-status';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <SyncStatus />
      <AuthGate>{children}</AuthGate>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}