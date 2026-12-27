'use client';

import { Button } from '@/components/ui/button';
import type { Task } from '@/features/tasks/types/task';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { FocusTimer } from './focus-timer';

export function FocusDialog({ task }: { task: Task }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" size="sm" />}>
        Focus
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Focus timer</DialogTitle>
          <DialogDescription>{task.title}</DialogDescription>
        </DialogHeader>

        <FocusTimer task={task} />
      </DialogContent>
    </Dialog>
  );
}