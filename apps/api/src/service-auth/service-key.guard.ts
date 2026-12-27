import { createHash, timingSafeEqual } from 'node:crypto';
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { SKIP_SERVICE_KEY } from './skip-service-key.decorator.js';

const digest = (value: string) => createHash('sha256').update(value).digest();

@Injectable()
export class ServiceKeyGuard implements CanActivate {
  private readonly logger = new Logger(ServiceKeyGuard.name);

  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext) {
    const mode = process.env.SERVICE_AUTH_MODE || 'off';

    const skip = this.reflector.getAllAndOverride<boolean>(SKIP_SERVICE_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (mode === 'off' || skip) {
      return true;
    }

    const request = context.switchToHttp().getRequest<Request>();
    const given = request.headers['x-service-key'];
    const expected = process.env.SERVICE_KEY;

    // сравниваем хеши: одинаковая длина и постоянное время
    const valid =
      typeof given === 'string' &&
      Boolean(expected) &&
      timingSafeEqual(digest(given), digest(expected!));

    if (valid) {
      return true;
    }

    this.logger.warn(
      `service key ${given ? 'invalid' : 'missing'}: ${request.method} ${request.path}`,
    );

    if (mode === 'shadow') {
      return true;
    }

    throw new UnauthorizedException();
  }
}
