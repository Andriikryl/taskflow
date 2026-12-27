import { sign, verifyServiceToken } from './service-token.js';

const now = 1_000_000;
const make = (key: string, expiresAt: number) =>
  `${expiresAt}.${sign(key, expiresAt)}`;

describe('verifyServiceToken', () => {
  it('accepts a fresh token', () => {
    expect(verifyServiceToken(make('a', now + 60), ['a'], now)).toBe(true);
  });

  it('accepts a token signed with the previous key', () => {
    expect(verifyServiceToken(make('old', now + 60), ['new', 'old'], now)).toBe(
      true,
    );
  });

  it.each([
    ['expired', make('a', now - 6)],
    ['living too long', make('a', now + 3600)],
    ['signed with another key', make('b', now + 60)],
    ['with a changed time', `${now + 59}.${sign('a', now + 60)}`],
    ['garbage', 'hello'],
  ])('rejects a token %s', (_name, token) => {
    expect(verifyServiceToken(token, ['a'], now)).toBe(false);
  });
});
