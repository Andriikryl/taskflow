'use client';

import { useMutationState } from '@tanstack/react-query';
import { tasksMutationKeys } from '../hooks/tasks-keys';

export function SyncStatus() {
  const statuses = useMutationState({
    filters: { mutationKey: tasksMutationKeys.all },
    select: (mutation) => mutation.state.status,
  });

  const pending = statuses.filter((status) => status === 'pending').length;
  const lastFailed = statuses.at(-1) === 'error';

  if (!pending && !lastFailed) return null;

  return (
    <p
      role="status"
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 border bg-background px-3 py-2 text-xs shadow"
    >
      {pending ? `Saving changes: ${pending}` : 'Failed to save the last change'}
    </p>
  );
}