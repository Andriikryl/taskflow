import { Injectable } from '@nestjs/common';

type Project = {
  id: string;
  name: string;
  description: string;
};

@Injectable()
export class ProjectsService {
  private projects: Project[] = [
    {
      id: '1',
      name: 'Personal tasks',
      description: 'My personal project',
    },
    {
      id: '2',
      name: 'Work tasks',
      description: 'Tasks related to work',
    },
  ];

  findAll() {
    return this.projects;
  }

  create(data: Omit<Project, 'id'>) {
    const project: Project = {
      id: crypto.randomUUID(),
      ...data,
    };

    this.projects.push(project);

    return project;
  }
}