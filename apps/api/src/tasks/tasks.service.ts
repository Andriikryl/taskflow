import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { ProjectsService } from '../projects/projects.service.js';
import type { Task, TaskPriority, TaskStatus } from './task.types.js';

@Injectable()
export class TasksService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly projectsService: ProjectsService,
  ) {}

  async findAll(
    projectId?: string,
    page = 1,
    limit = 5,
    status?: TaskStatus,
    priority?: TaskPriority,
  ) {
    // Prisma пропускает условия со значением undefined
    const where = {
      projectId: projectId || undefined,
      status: status || undefined,
      priority: priority || undefined,
    };

    const [data, total] = await this.prisma.$transaction([
      this.prisma.task.findMany({
        where,
        orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.task.count({ where }),
    ]);

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const task = await this.prisma.task.findUnique({ where: { id } });

    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    return task;
  }

  async create(data: Omit<Task, 'id'>) {
    // Проверяем, существует ли проект
    await this.projectsService.findOne(data.projectId);

    return this.prisma.task.create({ data });
  }

  async update(id: string, data: Partial<Omit<Task, 'id' | 'projectId'>>) {
    await this.findOne(id);

    return this.prisma.task.update({ where: { id }, data });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.task.delete({ where: { id } });
  }
}