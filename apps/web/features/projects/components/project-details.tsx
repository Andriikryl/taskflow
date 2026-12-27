'use client';

import Link from 'next/link';
import { useProject } from '../hooks/use-project';
import { useTasks } from '@/features/tasks/hooks/use-tasks';
import { TaskCreateDialog } from '@/features/tasks/components/task-create-dialog';
import { TaskEditDialog } from '@/features/tasks/components/task-edit-dialog';
import { TaskDeleteButton } from '@/features/tasks/components/task-delete-button';
import { useEffect, useSyncExternalStore } from 'react';
import { TaskFiltersBar } from '@/features/tasks/components/task-filters';
import { TaskDetailsDialog, TaskFromUrlDialog } from '@/features/tasks/components/task-details-dialog';
import type { TaskFilters } from '@/features/tasks/api/tasks-api';
import { useQueryStates } from 'nuqs';
import { FocusDialog } from '@/features/focus/components/focus-dialog';
import { taskSearchParams } from '@/features/tasks/search-params';
import { LinkedDescription } from '@/features/links/components/linked-description';
import { TaskSavingBadge } from '@/features/tasks/components/task-saving-badge';


import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { TaskStatusSelect } from '@/features/tasks/components/task-status-select';
import { TaskPrioritySelect } from '@/features/tasks/components/task-priority-select';
import { Button } from '@base-ui/react';

type ProjectDetailsProps = {
    projectId: string;
};

export function ProjectDetails({ projectId }: ProjectDetailsProps) {
    // false на сервере и при гидрации, true после неё
    const isClient = useSyncExternalStore(
        () => () => { },
        () => true,
        () => false,
    );
    // состояние списка живёт в адресе: ?page=2&status=done
    const [{ page, status, priority }, setParams] = useQueryStates(
        taskSearchParams,
        { history: 'push' },
    );
    const filters: TaskFilters = {
        status: status ?? undefined,
        priority: priority ?? undefined,
    };

    function handleFiltersChange(next: TaskFilters) {
        // null убирает параметр из адреса
        setParams({
            status: next.status ?? null,
            priority: next.priority ?? null,
            page: null,
        });
    }
    const {
        data: project,
        isPending: isProjectPending,
        isError: isProjectError,
    } = useProject(projectId);
    const {
        data: tasksData,
        isPending: isTasksPending,
        isError: isTasksError,
        isPlaceholderData,
        isFetching: isTasksFetching,
        isStale: isTasksStale,
        dataUpdatedAt: tasksUpdatedAt,
        refetch: refetchTasks,
    } = useTasks(projectId, page, filters);

    const tasks = tasksData?.data ?? [];
    const totalPages = tasksData?.totalPages ?? 0;

    useEffect(() => {
        if (
            !isPlaceholderData &&
            tasksData &&
            page > 1 &&
            tasksData.data.length === 0
        ) {
            setParams(
                { page: Math.max(1, tasksData.totalPages) },
                { history: 'replace' },
            );
        }
    }, [isPlaceholderData, tasksData, page, setParams]);


    if (isProjectPending) {
        return <p className="p-6">Loading project...</p>;
    }

    if (isProjectError || !project) {
        return <p className="p-6 text-destructive">Failed to load project.</p>;
    }

    return (
        <main className="space-y-6 p-6">
            <header>
                <Button>
                    <span className="mr-2">←</span>
                    <Link href="/">Go Back</Link>
                </Button>
            </header>
            <div className="space-y-1">
                <Card>
                    <CardHeader>
                        <CardTitle>{project.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-muted-foreground">
                            <LinkedDescription type="project" id={project.id} text={project.description} showBacklinks />
                        </div>
                    </CardContent>
                </Card>
            </div>

            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold">Tasks</h2>

                    <TaskCreateDialog projectId={projectId} />
                </div>
                <TaskFiltersBar filters={filters} onChange={handleFiltersChange} />

                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <button
                        type="button"
                        disabled={isTasksFetching}
                        onClick={() => refetchTasks()}
                        className="rounded border px-3 py-1 disabled:opacity-50"
                    >
                        {isTasksFetching ? 'Refreshing...' : 'Refresh'}
                    </button>

                    {isClient && tasksUpdatedAt > 0 && (
                        <span>
                            Updated at {new Date(tasksUpdatedAt).toLocaleTimeString()}
                            {' · '}
                            {isTasksStale ? 'stale' : 'fresh'}
                        </span>
                    )}
                </div>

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
                                <TaskSavingBadge taskId={task.id} />
                                <CardTitle>
                                    <Link href={`/tasks/${task.id}`} className="hover:underline">
                                        {task.title}
                                    </Link>
                                </CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-3">
                                <div>
                                    <LinkedDescription type="task" id={task.id} text={task.description} />
                                </div>

                                <div className="flex gap-3 items-center justify-between text-sm">
                                    <TaskStatusSelect task={task} />
                                    <TaskPrioritySelect task={task} />
                                </div>

                                <div className="flex gap-2 items-center justify-between flex-wrap">
                                    <FocusDialog task={task} />
                                    <TaskDetailsDialog taskId={task.id} />
                                    <TaskEditDialog task={task} />
                                    <TaskDeleteButton task={task} />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
                {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-4">
                        <button
                            disabled={page === 1 || isPlaceholderData}
                            onClick={() => setParams({ page: page - 1 })}
                            className="rounded border px-3 py-2 disabled:opacity-50"
                        >
                            Previous
                        </button>

                        <span className="text-sm">
                            Page {page} of {totalPages}
                        </span>

                        <button
                            disabled={page === totalPages || isPlaceholderData}
                            onClick={() => setParams({ page: page + 1 })}
                            className="rounded border px-3 py-2 disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                )}
            </section>
            <TaskFromUrlDialog />
        </main>
    );
}