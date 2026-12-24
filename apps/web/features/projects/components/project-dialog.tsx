'use client';

import type { FormEvent } from 'react';
import type { Project } from '@/types/project';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type ProjectDialogProps = {
  open: boolean;
  editingProject: Project | null;
  name: string;
  description: string;
  isSaving: boolean;
  mutationError: boolean;
  onOpenChange: (open: boolean) => void;
  onNameChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
};

export function ProjectDialog({
  open,
  editingProject,
  name,
  description,
  isSaving,
  mutationError,
  onOpenChange,
  onNameChange,
  onDescriptionChange,
  onSubmit,
  onClose,
}: ProjectDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {editingProject ? 'Edit project' : 'Create project'}
          </DialogTitle>

          <DialogDescription>
            {editingProject
              ? 'Update your project information.'
              : 'Add a new project to your workspace.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="project-name" className="text-sm font-medium">
              Name
            </label>

            <Input
              id="project-name"
              value={name}
              onChange={(event) => onNameChange(event.target.value)}
              placeholder="My project"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="project-description"
              className="text-sm font-medium"
            >
              Description
            </label>

            <Input
              id="project-description"
              value={description}
              onChange={(event) => onDescriptionChange(event.target.value)}
              placeholder="Project description"
              required
            />
          </div>

          {mutationError && (
            <p className="text-sm text-destructive">
              Failed to save project. Please try again.
            </p>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>

            <Button type="submit" disabled={isSaving}>
              {isSaving
                ? 'Saving...'
                : editingProject
                  ? 'Save changes'
                  : 'Create project'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}