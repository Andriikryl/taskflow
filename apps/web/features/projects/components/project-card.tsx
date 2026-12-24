
'use client';

import Link from 'next/link';

import type { Project } from '@/types/project';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type ProjectCardProps = {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
  onPrefetch: (projectId: string) => void;
  isDeleting: boolean;
};

export function ProjectCard({
  project,
  onEdit,
  onDelete,
  onPrefetch,
  isDeleting,
}: ProjectCardProps) {
  return (
    <Card>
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
              onMouseEnter={() => onPrefetch(project.id)}
              onFocus={() => onPrefetch(project.id)}
            >
              Open project
            </Link>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(project)}
          >
            Edit
          </Button>

          <Button
            variant="destructive"
            size="sm"
            disabled={isDeleting}
            onClick={() => onDelete(project)}
          >
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
