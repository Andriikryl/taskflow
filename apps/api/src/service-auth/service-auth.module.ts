import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ServiceKeyGuard } from './service-key.guard.js';

@Module({
  providers: [{ provide: APP_GUARD, useClass: ServiceKeyGuard }],
})
export class ServiceAuthModule {}
