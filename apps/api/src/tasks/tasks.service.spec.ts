import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';

import { PrismaService } from '../prisma/prisma.service.js';
import { ProjectsService } from '../projects/projects.service.js';
import { TasksService } from './tasks.service.js';

describe('TasksService', () => {
  let service: TasksService;

  // Подмена базы: тесты не ходят в PostgreSQL
  const prisma = {
    task: {
      findMany: vi.fn(),
      count: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
    },
    $transaction: vi.fn((queries: Promise<unknown>[]) => Promise.all(queries)),
  };
  const projectsService = { findOne: vi.fn() };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: PrismaService, useValue: prisma },
        { provide: ProjectsService, useValue: projectsService },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
  });

  it('applies filters and pagination', async () => {
    prisma.task.findMany.mockResolvedValue([]);
    prisma.task.count.mockResolvedValue(12);

    const result = await service.findAll('p1', 3, 5, 'done');

    const where = { projectId: 'p1', status: 'done', priority: undefined };
    expect(prisma.task.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where, skip: 10, take: 5 }),
    );
    expect(prisma.task.count).toHaveBeenCalledWith({ where });
    expect(result).toMatchObject({ total: 12, page: 3, totalPages: 3 });
  });

  it('throws when the task does not exist', async () => {
    prisma.task.findUnique.mockResolvedValue(null);

    await expect(service.findOne('missing')).rejects.toThrow(NotFoundException);
  });

  it('does not create a task for a missing project', async () => {
    projectsService.findOne.mockRejectedValue(new NotFoundException());

    await expect(
      service.create({
        projectId: 'missing',
        title: 'Title',
        description: 'Description',
        status: 'todo',
        priority: 'low',
      }),
    ).rejects.toThrow(NotFoundException);

    expect(prisma.task.create).not.toHaveBeenCalled();
  });
});
