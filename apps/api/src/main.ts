import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { StandardSchemaValidationPipe, ValidationPipe } from '@nestjs/common';

import 'dotenv/config';
import { assertEnv } from './env.js';

async function bootstrap() {
  assertEnv();

  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
    new StandardSchemaValidationPipe(),
  );
  app.enableCors({
    origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true,
  });
  const port = process.env.PORT ?? 3001;
  app.enableShutdownHooks();
  await app.listen(port);
}
await bootstrap();
