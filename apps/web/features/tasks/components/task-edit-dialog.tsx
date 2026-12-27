'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useUpdateTask } from '../hooks/use-update-task';
import { type TaskEditValues, taskEditSchema } from '../schemas/task-schema';
import type { Task } from '../types/task';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

type TaskEditDialogProps = {
  task: Task;
};

export function TaskEditDialog({ task }: TaskEditDialogProps) {
  const [open, setOpen] = useState(false);
  const updateTask = useUpdateTask();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskEditValues>({
    resolver: zodResolver(taskEditSchema),
    // Форма следит за задачей: значения обновятся вместе с кэшем
    values: { title: task.title, description: task.description },
  });

  function closeDialog() {
    setOpen(false);
    reset();
    updateTask.reset();
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => (next ? setOpen(true) : closeDialog())}
    >
      <DialogTrigger render={<Button variant="outline" size="sm" />}>
        Edit
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit task</DialogTitle>
          <DialogDescription>Update task details.</DialogDescription>
        </DialogHeader>

        <form
          noValidate
          className="space-y-4"
          onSubmit={handleSubmit((data) =>
            updateTask.mutate(
              { id: task.id, projectId: task.projectId, data },
              { onSuccess: () => setOpen(false) },
            ),
          )}
        >
          <div className="space-y-2">
            <label htmlFor={`title-${task.id}`}>Title</label>
            <Input
              id={`title-${task.id}`}
              aria-invalid={Boolean(errors.title)}
              {...register('title')}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor={`description-${task.id}`}>Description</label>
            <Input
              id={`description-${task.id}`}
              aria-invalid={Boolean(errors.description)}
              {...register('description')}
            />
            {errors.description && (
              <p className="text-sm text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>

          {updateTask.isError && (
            <p className="text-sm text-destructive">Failed to update task.</p>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={closeDialog}>
              Cancel
            </Button>
            <Button type="submit" disabled={updateTask.isPending}>
              {updateTask.isPending ? 'Saving...' : 'Save changes'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}