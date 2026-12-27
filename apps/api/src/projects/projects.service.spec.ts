import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';

import { PrismaService } from '../prisma/prisma.service.js';
import { ProjectsService } from './projects.service.js';
import { LinksService } from '../links/links.service.js';

describe('ProjectsService', () => {
  let service: ProjectsService;

  // Подмена базы: тесты не ходят в PostgreSQL
  const prisma = {
    project: {
      findMany: vi.fn(),
      count: vi.fn(),
      findFirst: vi.fn(),
      delete: vi.fn(),
    },
    $transaction: vi.fn((queries: Promise<unknown>[]) => Promise.all(queries)),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProjectsService,
        { provide: PrismaService, useValue: prisma },
        { provide: LinksService, useValue: { sync: vi.fn() } },
      ],
    }).compile();

    service = module.get<ProjectsService>(ProjectsService);
  });

  it('searches by name without regard to case', async () => {
    prisma.project.findMany.mockResolvedValue([]);
    prisma.project.count.mockResolvedValue(0);

    await service.findAll('u1', 2, 5, '  Work ');

    const where = {
      ownerId: 'u1',
      name: { contains: 'Work', mode: 'insensitive' },
    };
    expect(prisma.project.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where, skip: 5, take: 5 }),
    );
    expect(prisma.project.count).toHaveBeenCalledWith({ where });
  });

  it('does not delete a missing or foreign project', async () => {
    prisma.project.findFirst.mockResolvedValue(null);

    await expect(service.remove('u1', 'p1')).rejects.toThrow(NotFoundException);
    expect(prisma.project.findFirst).toHaveBeenCalledWith({
      where: { id: 'p1', ownerId: 'u1' },
    });
    expect(prisma.project.delete).not.toHaveBeenCalled();
  });
});
