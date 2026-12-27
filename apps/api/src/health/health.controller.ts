import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { Public } from '../auth/public.decorator.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { SkipServiceKey } from '../service-auth/skip-service-key.decorator.js';

@Public()
@SkipServiceKey()
@Controller('health')
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async check() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
    } catch {
      // подробности ошибки наружу не отдаём
      throw new ServiceUnavailableException('Database is unavailable');
    }

    return { status: 'ok' };
  }
}
