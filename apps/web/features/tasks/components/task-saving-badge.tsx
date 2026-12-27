'use client';

import { useMutationState } from '@tanstack/react-query';
import { tasksMutationKeys } from '../hooks/tasks-keys';

export function TaskSavingBadge({ taskId }: { taskId: string }) {
  const savingIds = useMutationState({
    filters: { mutationKey: tasksMutationKeys.update, status: 'pending' },
    select: (mutation) => (mutation.state.variables as { id: string }).id,
  });

  if (!savingIds.includes(taskId)) return null;

  return <span className="text-xs text-muted-foreground">Saving...</span>;
}