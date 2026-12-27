import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const TOKEN_TTL_SECONDS = 60;
// часы web и API могут немного расходиться
const CLOCK_SKEW_SECONDS = 5;

export const sign = (key: string, expiresAt: number) =>
  createHmac('sha256', key)
    .update(`taskflow-api.${expiresAt}`)
    .digest('base64url');

const digest = (value: string) => createHash('sha256').update(value).digest();

export const safeEqual = (a: string, b: string) =>
  timingSafeEqual(digest(a), digest(b));

// токен выглядит так: <время окончания>.<подпись>
export function verifyServiceToken(
  token: string,
  keys: string[],
  now = Math.floor(Date.now() / 1000),
) {
  const [expires = '', signature = '', ...rest] = token.split('.');
  const expiresAt = Number(expires);

  if (rest.length > 0 || !Number.isInteger(expiresAt)) {
    return false;
  }

  const expired = expiresAt < now - CLOCK_SKEW_SECONDS;
  const tooLong = expiresAt > now + TOKEN_TTL_SECONDS + CLOCK_SKEW_SECONDS;

  if (expired || tooLong) {
    return false;
  }

  return keys.some((key) => safeEqual(signature, sign(key, expiresAt)));
}
