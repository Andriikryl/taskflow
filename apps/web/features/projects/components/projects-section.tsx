
'use client';

import { useEffect, useState, type FormEvent } from 'react';

import {
  useInfiniteProjects,
  useCreateProject,
  useUpdateProject,
  useDeleteProject,
} from '../hooks/use-projects';

import { Input } from '@/components/ui/input';
import { useDebounce } from '@/hooks/use-debounce';

import { useInView } from 'react-intersection-observer';

import type { Project } from '@/types/project';

import { Button } from '@/components/ui/button';

import { getTasks } from '@/features/tasks/api/tasks-api';
import { tasksKeys } from '@/features/tasks/hooks/tasks-keys';

import { useQueryClient } from '@tanstack/react-query';
import { ProjectList } from './project-list';
import { ProjectDialog } from './project-dialog';
import { tasksQueryOptions } from '@/features/tasks/hooks/tasks-query-options';

export function ProjectsSection() {
  const [open, setOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const queryClient = useQueryClient();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search.trim());

  const { ref, inView } = useInView({
    rootMargin: '200px',
  });

  const {
    data,
    isPending,
    isError,
    isPlaceholderData,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useInfiniteProjects(debouncedSearch);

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
    if (inView && hasNextPage && !isFetchingNextPage && !isPlaceholderData) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, isPlaceholderData, fetchNextPage]);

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
      .query(tasksQueryOptions(projectId))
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

      <Input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search projects..."
        aria-label="Search projects"
        className="max-w-sm"
      />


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
      {!isPending && !isError && projects.length === 0 && (
        <p className="text-sm text-muted-foreground">
          {debouncedSearch
            ? 'No projects match your search.'
            : 'No projects yet. Create your first project.'}
        </p>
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
