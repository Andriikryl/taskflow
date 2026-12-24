'use client';

import type { Project } from '@/types/project';

import { ProjectCard } from './project-card';

type ProjectListProps = {
  projects: Project[];
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
  onPrefetch: (projectId: string) => void;
  isDeleting: boolean;
};

export function ProjectList({
  projects,
  onEdit,
  onDelete,
  onPrefetch,
  isDeleting,
}: ProjectListProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onEdit={onEdit}
          onDelete={onDelete}
          onPrefetch={onPrefetch}
          isDeleting={isDeleting}
        />
      ))}
    </div>
  );
}