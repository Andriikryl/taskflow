'use client';

import Link from 'next/link';
import { useQueryState } from 'nuqs';

import { useTask } from '../hooks/use-task';
import { Button } from '@/components/ui/button';
import { useProjectName } from '@/features/projects/hooks/use-project-name';
import { useLinks } from '@/features/links/hooks/use-links';
import { itemHref, LinkedText } from '@/features/links/components/linked-text';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

// какая задача открыта, хранится в адресе: ?task=id
function useOpenTask() {
    return useQueryState('task', { history: 'push' });
}

// кнопка на карточке только записывает id в адрес
export function TaskDetailsDialog({ taskId }: { taskId: string }) {
    const [, setOpenTask] = useOpenTask();

    return (
        <Button variant="outline" size="sm" onClick={() => setOpenTask(taskId)}>
            Details
        </Button>
    );
}

// сам диалог, один на страницу
export function TaskFromUrlDialog() {
    const [taskId, setOpenTask] = useOpenTask();

    return (
        <Dialog
            open={taskId !== null}
            onOpenChange={(open) => {
                if (!open) setOpenTask(null);
            }}
        >
            {taskId && <TaskDetails taskId={taskId} />}
        </Dialog>
    );
}

function TaskDetails({ taskId }: { taskId: string }) {
    const { data: task, isPending, isError } = useTask(taskId, true);
    const { data: projectName } = useProjectName(task?.projectId);
    const { data: links } = useLinks('task', taskId);

    return (
        <DialogContent>
            <DialogHeader>
                <DialogTitle>{task?.title ?? 'Task'}</DialogTitle>
                {/* div вместо p: LinkedText сам создаёт абзацы */}
                <DialogDescription render={<div />}>
                    {task ? (
                        <LinkedText text={task.description} links={links?.outgoing ?? []} />
                    ) : (
                        'Task details'
                    )}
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

            <Link href={`/tasks/${taskId}`} className="text-sm underline">
                Открыть страницу задачи
            </Link>

            {links && links.incoming.length > 0 && (
                <section className="text-sm">
                    <h3 className="font-medium">Ссылаются сюда</h3>
                    <ul>
                        {links.incoming.map((item) => (
                            <li key={item.id}>
                                <Link href={itemHref(item)} className="underline">
                                    {item.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </DialogContent>
    );
}