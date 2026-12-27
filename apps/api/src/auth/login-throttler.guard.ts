import { Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';

@Injectable()
export class LoginThrottlerGuard extends ThrottlerGuard {
  // Считаем попытки по email, а не по IP
  protected async getTracker(req: Record<string, any>): Promise<string> {
    const email = req.body?.email;

    return typeof email === 'string' ? email.toLowerCase() : req.ip;
  }
}