import { describe, it, expect } from 'vitest';
import { extractUserRoles, isTokenExpired, parseJwtPayload } from './jwtRole';

function makeJwt(payload: unknown): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `${header}.${body}.signature`;
}

describe('jwtRole utilities', () => {
  describe('parseJwtPayload', () => {
    it('parses a valid base64url JWT payload including UTF-8 characters', () => {
      const token = makeJwt({ sub: '42', name: 'Олександр', role: 'CUSTOMER' });
      expect(parseJwtPayload(token)).toEqual({
        sub: '42',
        name: 'Олександр',
        role: 'CUSTOMER',
      });
    });

    it('returns null without throwing for malformed or non-JWT inputs', () => {
      expect(parseJwtPayload(null)).toBeNull();
      expect(parseJwtPayload(undefined)).toBeNull();
      expect(parseJwtPayload('')).toBeNull();
      expect(parseJwtPayload('not-a-jwt')).toBeNull();
      expect(parseJwtPayload('a.b')).toBeNull();
      expect(parseJwtPayload('a.!!!invalid_base64!!!.c')).toBeNull();
      const nonObjectToken = `${Buffer.from('{}').toString('base64url')}.${Buffer.from('[1,2]').toString('base64url')}.sig`;
      expect(parseJwtPayload(nonObjectToken)).toBeNull();
    });
  });

  describe('isTokenExpired', () => {
    it('returns true for expired tokens and false for valid future tokens', () => {
      const nowMs = 1_700_000_000_000;
      const expiredToken = makeJwt({ sub: '1', exp: 1_699_999_999 });
      const boundaryToken = makeJwt({ sub: '1', exp: 1_700_000_000 });
      const activeToken = makeJwt({ sub: '1', exp: 1_700_000_600 });

      expect(isTokenExpired(expiredToken, nowMs)).toBe(true);
      expect(isTokenExpired(boundaryToken, nowMs)).toBe(true);
      expect(isTokenExpired(activeToken, nowMs)).toBe(false);
    });

    it('returns true for malformed tokens or non-numeric exp, and false when exp is omitted', () => {
      expect(isTokenExpired('malformed')).toBe(true);
      expect(isTokenExpired(null)).toBe(true);
      expect(isTokenExpired(makeJwt({ sub: '1', exp: 'soon' }))).toBe(true);
      expect(isTokenExpired(makeJwt({ sub: '1' }))).toBe(false);
    });
  });

  describe('extractUserRoles', () => {
    it('extracts and normalizes role string and ROLE_ prefixes', () => {
      const token = makeJwt({ role: 'role_admin' });
      expect(extractUserRoles(token)).toEqual(['ROLE_ADMIN', 'ADMIN']);
    });

    it('handles roles string arrays and authorities object arrays without duplicates', () => {
      const token = makeJwt({
        role: 'seller',
        roles: ['ROLE_SELLER', 'moderator'],
        authorities: [
          { authority: 'ROLE_ADMIN' },
          { authority: 'SUPER_ADMIN' },
          { authority: '' },
          null,
        ],
      });

      expect(extractUserRoles(token)).toEqual([
        'SELLER',
        'ROLE_SELLER',
        'MODERATOR',
        'ROLE_ADMIN',
        'ADMIN',
        'SUPER_ADMIN',
      ]);
    });

    it('returns an empty array safely when token is invalid or lacks role claims', () => {
      expect(extractUserRoles('garbage')).toEqual([]);
      expect(extractUserRoles(undefined)).toEqual([]);
      expect(extractUserRoles(makeJwt({ sub: '123' }))).toEqual([]);
    });
  });
});
