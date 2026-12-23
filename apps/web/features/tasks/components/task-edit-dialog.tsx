
'use client';

import { useState, type FormEvent } from 'react';
import { useUpdateTask } from '../hooks/use-update-task';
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
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);

  const updateTask = useUpdateTask();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    updateTask.mutate(
      {
        id: task.id,
        projectId: task.projectId,
        data: { title, description },
      },
      {
        onSuccess: () => setOpen(false),
      },
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button variant="outline" size="sm">
          Edit
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit task</DialogTitle>
          <DialogDescription>
            Update task details.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor={`title-${task.id}`}>Title</label>
            <Input
              id={`title-${task.id}`}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor={`description-${task.id}`}>Description</label>
            <Input
              id={`description-${task.id}`}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              required
            />
          </div>

          {updateTask.isError && (
            <p className="text-sm text-destructive">
              Failed to update task.
            </p>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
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
