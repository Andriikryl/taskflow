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
});
