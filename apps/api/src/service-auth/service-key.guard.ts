import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { verifyServiceToken } from './service-token.js';
import { SKIP_SERVICE_KEY } from './skip-service-key.decorator.js';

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
    const token = request.headers['x-service-token'];
    // второй ключ нужен только во время замены
    const keys = [
      process.env.SERVICE_KEY,
      process.env.SERVICE_KEY_PREVIOUS,
    ].filter((value): value is string => Boolean(value));

    if (typeof token === 'string' && verifyServiceToken(token, keys)) {
      return true;
    }

    this.logger.warn(
      `service auth ${token ? 'invalid' : 'missing'}: ${request.method} ${request.path}`,
    );

    if (mode === 'shadow') {
      return true;
    }

    throw new UnauthorizedException();
  }
}
