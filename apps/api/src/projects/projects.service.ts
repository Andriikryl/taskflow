import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

type ProjectData = {
  name: string;
  description: string;
};

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) { }

  async findAll(userId: string, page = 1, limit = 5, search = '') {
    const where = {
      ownerId: userId,
      name: { contains: search.trim(), mode: 'insensitive' as const },
    };

    const [data, total] = await this.prisma.$transaction([
      this.prisma.project.findMany({
        where,
        orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.project.count({ where }),
    ]);

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(userId: string, id: string) {
    const project = await this.prisma.project.findFirst({
      where: { id, ownerId: userId },
    });

    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    return project;
  }

  async update(userId: string, id: string, data: Partial<ProjectData>) {
    await this.findOne(userId, id);

    return this.prisma.project.update({ where: { id }, data });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);

    return this.prisma.project.delete({ where: { id } });
  }

  create(userId: string, data: ProjectData) {
    return this.prisma.project.create({ data: { ...data, ownerId: userId } });
  }
}