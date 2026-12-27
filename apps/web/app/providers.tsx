'use client';

import {
  type DehydratedState,
  HydrationBoundary,
  QueryClientProvider,
} from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';
import { AuthGate } from '@/features/auth/components/auth-gate';
import { createQueryClient } from '@/lib/query-client';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { SyncStatus } from '@/features/tasks/components/sync-status';

export function Providers({
  children,
  dehydratedState,
}: {
  children: React.ReactNode;
  dehydratedState: DehydratedState;
}) {
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <SyncStatus />
      <NuqsAdapter>
        <HydrationBoundary state={dehydratedState}>
          <AuthGate>{children}</AuthGate>
        </HydrationBoundary>
      </NuqsAdapter>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}