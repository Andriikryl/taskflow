import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';

import { PrismaClient } from '../src/generated/prisma/client.js';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

await prisma.project.upsert({
  where: { id: 'seed-project' },
  update: {},
  create: { id: 'seed-project', name: 'Demo project', description: 'Seed data' },
});

await prisma.task.createMany({
  data: Array.from({ length: 12 }, (_, i) => ({
    id: `seed-task-${i + 1}`,
    projectId: 'seed-project',
    title: `Task ${i + 1}`,
    description: 'Seed task',
    status: (['todo', 'in_progress', 'done'] as const)[i % 3],
    priority: (['low', 'medium', 'high'] as const)[i % 3],
  })),
  skipDuplicates: true,
});

await prisma.$disconnect();