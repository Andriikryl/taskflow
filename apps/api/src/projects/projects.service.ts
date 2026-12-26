import { Injectable, NotFoundException } from '@nestjs/common';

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

  findAll(page = 1, limit = 5, search = '') {
    const query = search.trim().toLowerCase();

    const filteredProjects = this.projects.filter((project) =>
      project.name.toLowerCase().includes(query),
    );

    const total = filteredProjects.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;

    const data = filteredProjects.slice(
      startIndex,
      startIndex + limit,
    );

    return {
      data,
      total,
      page,
      limit,
      totalPages,
    };
  }

  findOne(id: string) {
    const project = this.projects.find((project) => project.id === id);

    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    return project;
  }

  update(id: string, data: Partial<Project>) {
    const project = this.findOne(id);

    Object.assign(project, data);

    return project;
  }

  remove(id: string) {
    const project = this.findOne(id);

    this.projects = this.projects.filter(
      (project) => project.id !== id,
    );

    return project;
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