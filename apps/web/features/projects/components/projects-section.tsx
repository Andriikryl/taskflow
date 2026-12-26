
'use client';

import { useEffect, useState, type FormEvent } from 'react';

import {
  useInfiniteProjects,
  useCreateProject,
  useUpdateProject,
  useDeleteProject,
} from '../hooks/use-projects';

import { useInView } from 'react-intersection-observer';

import type { Project } from '@/types/project';

import { Button } from '@/components/ui/button';

import { getTasks } from '@/features/tasks/api/tasks-api';
import { tasksKeys } from '@/features/tasks/hooks/tasks-keys';

import { useQueryClient } from '@tanstack/react-query';
import { ProjectList } from './project-list';
import { ProjectDialog } from './project-dialog';

export function ProjectsSection() {
  const [open, setOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const queryClient = useQueryClient();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const { ref, inView } = useInView({
    rootMargin: '200px',
  });

  const {
    data,
    isPending,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useInfiniteProjects();

  const projects = data?.pages.flatMap((page) => page.data) ?? [];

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

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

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

      <ProjectList
        projects={projects}
        onEdit={openEditDialog}
        onDelete={handleDelete}
        onPrefetch={prefetchProjectTasks}
        isDeleting={deleteProject.isPending}
      />

      {hasNextPage && (
        <div
          ref={ref}
          className="flex justify-center py-4"
        >
          {isFetchingNextPage && (
            <p className="text-sm text-muted-foreground">
              Loading more projects...
            </p>
          )}
        </div>
      )}

      <ProjectDialog
        open={open}
        editingProject={editingProject}
        name={name}
        description={description}
        isSaving={isSaving}
        mutationError={mutationError}
        onOpenChange={setOpen}
        onNameChange={setName}
        onDescriptionChange={setDescription}
        onSubmit={handleSubmit}
        onClose={closeDialog}
      />

    </section>
  );
}
