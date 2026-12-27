import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { PrismaService } from './../src/prisma/prisma.service.js';
import { sign } from './../src/service-auth/service-token.js';

describe('Service key (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue({ $queryRaw: async () => [1] })
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  const useMode = (mode: string) => {
    vi.stubEnv('SERVICE_AUTH_MODE', mode);
    vi.stubEnv('SERVICE_KEY', 'test-key');
  };

  it('lets everything through in shadow mode', async () => {
    useMode('shadow');

    await request(app.getHttpServer()).get('/').expect(200);
  });

  it.each([undefined, 'wrong'])('rejects token %s', async (token) => {
    useMode('enforce');
    const call = request(app.getHttpServer()).get('/');

    await (token ? call.set('x-service-token', token) : call).expect(401);
  });

  it('no longer accepts the key itself', async () => {
    useMode('enforce');

    await request(app.getHttpServer())
      .get('/')
      .set('x-service-key', 'test-key')
      .expect(401);
  });

  it('accepts a signed token', async () => {
    useMode('enforce');
    const expiresAt = Math.floor(Date.now() / 1000) + 60;

    await request(app.getHttpServer())
      .get('/')
      .set('x-service-token', `${expiresAt}.${sign('test-key', expiresAt)}`)
      .expect(200);
  });

  it('keeps the health check open', async () => {
    useMode('enforce');

    await request(app.getHttpServer()).get('/health').expect(200);
  });
});
