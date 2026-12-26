'use client';

import { useState } from 'react';

import { useTask } from '../hooks/use-task';
import { Button } from '@/components/ui/button';
import { useProjectName } from '@/features/projects/hooks/use-project-name';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';

type TaskDetailsDialogProps = {
    taskId: string;
};

export function TaskDetailsDialog({ taskId }: TaskDetailsDialogProps) {
    const [open, setOpen] = useState(false);
    const {
        data: task,
        isPending,
        isError,
        isPlaceholderData,
    } = useTask(taskId, open);

    const { data: projectName } = useProjectName(task?.projectId);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={<Button variant="outline" size="sm" />}>
                Details
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{task?.title ?? 'Task'}</DialogTitle>
                    <DialogDescription>
                        {task?.description ?? 'Task details'}
                    </DialogDescription>
                </DialogHeader>

                {isPending && <p>Loading task...</p>}
                {isError && <p className="text-destructive">Failed to load task.</p>}

                {task && (
                    <dl className="grid grid-cols-2 gap-2 text-sm">
                        <dt className="text-muted-foreground">Status</dt>
                        <dd>{task.status}</dd>
                        <dt className="text-muted-foreground">Priority</dt>
                        <dd>{task.priority}</dd>
                        <dt className="text-muted-foreground">Project</dt>
                        <dd>{projectName ?? '—'}</dd>
                    </dl>
                )}

                {isPlaceholderData && (
                    <p className="text-xs text-muted-foreground">
                        Showing data from the list, checking the server...
                    </p>
                )}
            </DialogContent>
        </Dialog>
    );
}