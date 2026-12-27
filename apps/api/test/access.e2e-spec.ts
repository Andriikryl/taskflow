import { Controller, Get, INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { hashToken } from './../src/auth/session.js';
import { PrismaService } from './../src/prisma/prisma.service.js';

// контроллер, на котором "забыли" про защиту
@Controller('forgotten')
class ForgottenController {
  @Get()
  secret() {
    return 'secret';
  }
}

type Where = { id: string; ownerId?: string; project?: { ownerId: string } };

// подмена базы: пользователь alice, а проект и задача принадлежат bob
const fakePrisma = {
  session: {
    findFirst: async ({ where }: { where: { id: string } }) =>
      where.id === hashToken('alice-token')
        ? { user: { id: 'alice', email: 'alice@example.com' } }
        : null,
  },
  project: {
    findFirst: async ({ where }: { where: Where }) =>
      where.ownerId === 'bob' ? { id: where.id } : null,
  },
  task: {
    findFirst: async ({ where }: { where: Where }) =>
      where.project?.ownerId === 'bob' ? { id: where.id } : null,
  },
};

describe('Access control (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
      controllers: [ForgottenController],
    })
      .overrideProvider(PrismaService)
      .useValue(fakePrisma)
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it.each([
    ['get', '/projects'],
    ['post', '/projects'],
    ['get', '/projects/p1'],
    ['patch', '/projects/p1'],
    ['delete', '/projects/p1'],
    ['get', '/tasks'],
    ['post', '/tasks'],
    ['get', '/tasks/t1'],
    ['patch', '/tasks/t1'],
    ['delete', '/tasks/t1'],
    ['get', '/auth/me'],
    ['get', '/forgotten'],
  ] as const)('%s %s without a session is 401', async (method, path) => {
    await request(app.getHttpServer())[method](path).expect(401);
  });

  it('keeps public routes open', async () => {
    await request(app.getHttpServer()).get('/').expect(200);
    await request(app.getHttpServer()).post('/auth/logout').expect(204);
  });

  it.each(['/projects/p1', '/tasks/t1'])(
    "hides another user's data: %s",
    async (path) => {
      await request(app.getHttpServer())
        .get(path)
        .set('Cookie', 'session=alice-token')
        .expect(404);
    },
  );
});