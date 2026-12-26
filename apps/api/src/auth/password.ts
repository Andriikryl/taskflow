import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt) as (
  password: string,
  salt: string,
  keylen: number,
  options: ScryptOptions,
) => Promise<Buffer>;

const OPTIONS: ScryptOptions = { N: 16384, r: 8, p: 5 };

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  const key = await scryptAsync(password, salt, 64, OPTIONS);
  return `${salt}:${key.toString('hex')}`;
}

export async function verifyPassword(password: string, passwordHash: string) {
  const [salt, hash] = passwordHash.split(':');
  const key = await scryptAsync(password, salt, 64, OPTIONS);
  return timingSafeEqual(key, Buffer.from(hash, 'hex'));
}