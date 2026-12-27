'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { FocusTimer } from './focus-timer';

export function FocusDialog({ taskTitle }: { taskTitle: string }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" size="sm" />}>
        Focus
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Focus timer</DialogTitle>
          <DialogDescription>{taskTitle}</DialogDescription>
        </DialogHeader>

        <FocusTimer />
      </DialogContent>
    </Dialog>
  );
}