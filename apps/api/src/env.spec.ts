import { assertEnv } from './env.js';

describe('assertEnv', () => {
  it('passes locally with a database url', () => {
    expect(() => assertEnv({ DATABASE_URL: 'x' })).not.toThrow();
  });

  it('names every missing variable in production', () => {
    expect(() => assertEnv({ NODE_ENV: 'production' })).toThrow(
      'DATABASE_URL, WEB_ORIGIN',
    );
  });

  it('requires the key once service auth is on', () => {
    expect(() =>
      assertEnv({ DATABASE_URL: 'x', SERVICE_AUTH_MODE: 'shadow' }),
    ).toThrow('SERVICE_KEY');
  });

  it('rejects a mistyped mode', () => {
    expect(() =>
      assertEnv({ DATABASE_URL: 'x', SERVICE_AUTH_MODE: 'enforced' }),
    ).toThrow('Unknown SERVICE_AUTH_MODE');
  });
});
