import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import type { AuthRequest } from './auth.guard.js';
import { Public } from './public.decorator.js';
import { AuthService } from './auth.service.js';
import { LoginThrottlerGuard } from './login-throttler.guard.js';
import {
  cookieOptions,
  readSessionToken,
  SESSION_COOKIE,
  SESSION_TTL_MS,
} from './session.js';

import {
  loginSchema,
  registerSchema,
  type AuthFormValues,
} from '@repo/schemas';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Public()
  @Post('register')
  register(@Body({ schema: registerSchema }) dto: AuthFormValues) {
    return this.authService.register(dto);
  }

  @Public()
  @Post('login')
  @UseGuards(LoginThrottlerGuard)
  @HttpCode(200)
  async login(
    @Body({ schema: loginSchema }) dto: AuthFormValues,
    @Res({ passthrough: true }) response: Response,
  ) {
    const { token, user } = await this.authService.login(dto);

    response.cookie(SESSION_COOKIE, token, {
      ...cookieOptions,
      maxAge: SESSION_TTL_MS,
    });

    return user;
  }

  @Public()
  @Post('logout')
  @HttpCode(204)
  async logout(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const token = readSessionToken(request);

    if (token) {
      await this.authService.logout(token);
    }

    response.clearCookie(SESSION_COOKIE, cookieOptions);
  }

  @Get('me')
  me(@Req() request: AuthRequest) {
    return request.user;
  }
}