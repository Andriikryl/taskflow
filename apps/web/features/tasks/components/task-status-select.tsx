
'use client';

import { useUpdateTask } from '../hooks/use-update-task';
import type { Task, TaskStatus } from '../types/task';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

type TaskStatusSelectProps = {
    task: Task;
};

export function TaskStatusSelect({ task }: TaskStatusSelectProps) {
    const updateTask = useUpdateTask();

    function handleStatusChange(value: TaskStatus | null) {
        if (!value) return;

        updateTask.mutate({
            id: task.id,
            projectId: task.projectId,
            data: {
                status: value,
            },
        });
    }

    return (
        <Select
            value={task.status}
            onValueChange={handleStatusChange}
            disabled={updateTask.isPending}
        >
            <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Select status" />
            </SelectTrigger>

            <SelectContent>
                <SelectItem value="todo">To do</SelectItem>
                <SelectItem value="in_progress">In progress</SelectItem>
                <SelectItem value="done">Done</SelectItem>
            </SelectContent>
        </Select>
    );
}
