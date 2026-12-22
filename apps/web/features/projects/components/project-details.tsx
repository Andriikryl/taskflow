'use client';

import { useProject } from '../hooks/use-project';
import { useTasks } from '@/features/tasks/hooks/use-tasks';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type ProjectDetailsProps = {
  projectId: string;
};

export function ProjectDetails({ projectId }: ProjectDetailsProps) {
  const {
    data: project,
    isPending: isProjectPending,
    isError: isProjectError,
  } = useProject(projectId);

  const {
    data: tasks = [],
    isPending: isTasksPending,
    isError: isTasksError,
  } = useTasks(projectId);

  if (isProjectPending) {
    return <p className="p-6">Loading project...</p>;
  }

  if (isProjectError || !project) {
    return <p className="p-6 text-destructive">Failed to load project.</p>;
  }

  return (
    <main className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">{project.name}</h1>
        <p className="text-muted-foreground">{project.description}</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Tasks</h2>

        {isTasksPending && <p>Loading tasks...</p>}

        {isTasksError && (
          <p className="text-destructive">Failed to load tasks.</p>
        )}

        {!isTasksPending && !isTasksError && tasks.length === 0 && (
          <p className="text-sm text-muted-foreground">
            No tasks yet. Create your first task.
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tasks.map((task) => (
            <Card key={task.id}>
              <CardHeader>
                <CardTitle>{task.title}</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {task.description}
                </p>

                <div className="mt-3 flex gap-2 text-xs">
                  <span>Status: {task.status}</span>
                  <span>Priority: {task.priority}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}