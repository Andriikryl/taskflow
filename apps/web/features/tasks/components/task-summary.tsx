'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTaskSummary } from '../hooks/use-task-summary';

export function TaskSummary() {
  const { total, done, isPending, isError } = useTaskSummary();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Tasks done
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold">
          {isError ? '—' : isPending ? '...' : `${done} / ${total}`}
        </p>
      </CardContent>
    </Card>
  );
}