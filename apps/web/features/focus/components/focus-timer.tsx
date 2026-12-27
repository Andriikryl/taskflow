'use client';

import { useMachine } from '@xstate/react';
import { Button } from '@/components/ui/button';
import { focusMachine, LONG_BREAK_EVERY } from '../machines/focus-machine';
import { useUpdateTask } from '@/features/tasks/hooks/use-update-task';
import type { Task } from '@/features/tasks/types/task';

// 1500 -> "25:00"
function formatTime(seconds: number) {
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${String(seconds % 60).padStart(2, '0')}`;
}

export function FocusTimer({ task }: { task: Task }) {
    const updateTask = useUpdateTask();
    const [state, send] = useMachine(focusMachine, { input: {} });
    const { remaining, completed } = state.context;

    function getTitle() {
        if (state.matches('idle')) return 'Ready to focus';
        if (state.can({ type: 'RESUME' })) return 'Paused';
        if (state.matches('focus')) return 'Focusing…';
        return completed % LONG_BREAK_EVERY === 0 ? 'Long break' : 'Short break';
    }

    return (
        <div className="space-y-4 text-center">
            <p className="text-lg font-semibold">{getTitle()}</p>

            <p className="text-5xl font-bold tabular-nums">{formatTime(remaining)}</p>

            <p className="text-sm text-muted-foreground">Pomodoros: {completed}</p>

            {state.matches('break') && task.status !== 'done' && (
                <Button
                    variant="secondary"
                    disabled={updateTask.isPending}
                    onClick={() =>
                        updateTask.mutate({
                            id: task.id,
                            projectId: task.projectId,
                            data: { status: 'done' },
                        })
                    }
                >
                    Mark task as done
                </Button>
            )}

            {updateTask.isError && (
                <p className="text-sm text-destructive">Failed to update task.</p>
            )}

            <div className="flex justify-center gap-2">
                {state.can({ type: 'START' }) && (
                    <Button onClick={() => send({ type: 'START' })}>Start</Button>
                )}
                {state.can({ type: 'PAUSE' }) && (
                    <Button onClick={() => send({ type: 'PAUSE' })}>Pause</Button>
                )}
                {state.can({ type: 'RESUME' }) && (
                    <Button onClick={() => send({ type: 'RESUME' })}>Resume</Button>
                )}
                {state.matches('focus') && (
                    <Button variant="outline" onClick={() => send({ type: 'RESET' })}>
                        Reset
                    </Button>
                )}
                {state.matches('break') && (
                    <Button variant="outline" onClick={() => send({ type: 'SKIP' })}>
                        Skip break
                    </Button>
                )}
            </div>
        </div>
    );
}