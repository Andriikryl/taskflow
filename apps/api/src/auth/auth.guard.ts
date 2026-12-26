import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service.js';
import { readSessionToken } from './session.js';

export type AuthRequest = Request & { user: { id: string; email: string } };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<AuthRequest>();
    const token = readSessionToken(request);
    const user = token ? await this.authService.findUserByToken(token) : null;

    if (!user) {
      throw new UnauthorizedException();
    }

    request.user = user;
    return true;
  }
}