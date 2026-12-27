'use client';

import Link from 'next/link';

import { useTask } from '../hooks/use-task';
import { TaskStatusSelect } from './task-status-select';
import { TaskPrioritySelect } from './task-priority-select';
import { TaskEditDialog } from './task-edit-dialog';
import { useProjectName } from '@/features/projects/hooks/use-project-name';
import { LinkedDescription } from '@/features/links/components/linked-description';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function TaskPage({ taskId }: { taskId: string }) {
    const { data: task, isPending, isError } = useTask(taskId, true);
    const { data: projectName } = useProjectName(task?.projectId);

    if (isPending) {
        return <p className="p-6">Loading task...</p>;
    }

    if (isError || !task) {
        return <p className="p-6 text-destructive">Failed to load task.</p>;
    }

    return (
        <main className="space-y-6 p-6">
            <Link href={`/projects/${task.projectId}`} className="underline">
                ← {projectName ?? 'Project'}
            </Link>

            <Card>
                <CardHeader>
                    <CardTitle>{task.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <LinkedDescription type="task" id={task.id} text={task.description} showBacklinks />
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-sm">
                        <TaskStatusSelect task={task} />
                        <TaskPrioritySelect task={task} />
                        <TaskEditDialog task={task} />
                    </div>
                </CardContent>
            </Card>
        </main>
    );
}
