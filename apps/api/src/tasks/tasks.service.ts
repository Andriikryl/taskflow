import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { ProjectsService } from '../projects/projects.service.js';
import type { Task, TaskPriority, TaskStatus } from './task.types.js';
import { LinksService } from '../links/links.service.js';

@Injectable()
export class TasksService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly projectsService: ProjectsService,
    private readonly linksService: LinksService,
  ) { }

  async findAll(
    userId: string,
    projectId?: string,
    page = 1,
    limit = 5,
    status?: TaskStatus,
    priority?: TaskPriority,
  ) {
    // Prisma пропускает условия со значением undefined
    const where = {
      project: { ownerId: userId },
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

  async findOne(userId: string, id: string) {
    const task = await this.prisma.task.findFirst({
      where: { id, project: { ownerId: userId } },
    });

    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    return task;
  }

  async create(userId: string, data: Omit<Task, 'id'>) {
    // Проект должен существовать и принадлежать пользователю
    await this.projectsService.findOne(userId, data.projectId);

    const task = await this.prisma.task.create({ data });
    await this.linksService.sync(userId, { sourceTaskId: task.id }, task.description);

    return task;
  }

  async update(
    userId: string,
    id: string,
    data: Partial<Omit<Task, 'id' | 'projectId'>>,
  ) {
    await this.findOne(userId, id);

    const task = await this.prisma.task.update({ where: { id }, data });

    // смена статуса или приоритета текст не трогает
    if (data.description !== undefined) {
      await this.linksService.sync(userId, { sourceTaskId: id }, task.description);
    }

    return task;
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);

    return this.prisma.task.delete({ where: { id } });
  }
}