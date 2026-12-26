import { createHash } from 'node:crypto';
import type { Request } from 'express';

export const SESSION_COOKIE = 'session';
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
};

export function hashToken(token: string) {
  return createHash('sha256').update(token).digest('hex');
}

export function readSessionToken(request: Request) {
  const prefix = `${SESSION_COOKIE}=`;

  return request.headers.cookie
    ?.split('; ')
    .find((part) => part.startsWith(prefix))
    ?.slice(prefix.length);
}