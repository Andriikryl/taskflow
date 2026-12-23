
'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';

import {
  useProjects,
  useCreateProject,
  useUpdateProject,
  useDeleteProject,
} from '../hooks/use-projects';

import type { Project } from '@/types/project';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { getTasks } from '@/features/tasks/api/tasks-api';
import { tasksKeys } from '@/features/tasks/hooks/tasks-keys';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useQueryClient } from '@tanstack/react-query';

export function ProjectsSection() {
  const [open, setOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const queryClient = useQueryClient();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const { data: projects = [], isPending, isError } = useProjects();

  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();

  const isSaving = createProject.isPending || updateProject.isPending;

  function openCreateDialog() {
    setEditingProject(null);
    setName('');
    setDescription('');
    setOpen(true);
  }

  function openEditDialog(project: Project) {
    setEditingProject(project);
    setName(project.name);
    setDescription(project.description);
    setOpen(true);
  }

  function closeDialog() {
    setOpen(false);
    setEditingProject(null);
    setName('');
    setDescription('');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (editingProject) {
      updateProject.mutate(
        {
          id: editingProject.id,
          data: { name, description },
        },
        {
          onSuccess: closeDialog,
        },
      );

      return;
    }

    createProject.mutate(
      { name, description },
      {
        onSuccess: closeDialog,
      },
    );
  }

  function handleDelete(project: Project) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.name}"?`,
    );

    if (!confirmed) return;

    deleteProject.mutate(project.id);
  }

  function prefetchProjectTasks(projectId: string) {
    void queryClient
      .query({
        queryKey: tasksKeys.list(projectId),
        queryFn: () => getTasks(projectId),
        staleTime: 30_000,
      })
      .catch(() => { });
  }

  const mutationError = createProject.isError || updateProject.isError;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Your projects</h2>
          <p className="text-sm text-muted-foreground">
            All your projects in one place.
          </p>
        </div>

        <Button onClick={openCreateDialog}>New project</Button>
      </div>

      {isPending && (
        <p className="text-sm text-muted-foreground">
          Loading projects...
        </p>
      )}

      {isError && (
        <p className="text-sm text-destructive">
          Failed to load projects.
        </p>
      )}

      {!isPending && !isError && projects.length === 0 && (
        <p className="text-sm text-muted-foreground">
          No projects yet. Create your first project.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id}>
            <CardHeader>
              <CardTitle>{project.name}</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                {project.description}
              </p>

              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Link
                    href={`/projects/${project.id}`}
                    onMouseEnter={() => prefetchProjectTasks(project.id)}
                    onFocus={() => prefetchProjectTasks(project.id)}
                  >
                    Open project
                  </Link>
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openEditDialog(project)}
                >
                  Edit
                </Button>

                <Button
                  variant="destructive"
                  size="sm"
                  disabled={deleteProject.isPending}
                  onClick={() => handleDelete(project)}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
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

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="project-name" className="text-sm font-medium">
                Name
              </label>

              <Input
                id="project-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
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
                onChange={(event) => setDescription(event.target.value)}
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
              <Button
                type="button"
                variant="outline"
                onClick={closeDialog}
              >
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
    </section>
  );
}
