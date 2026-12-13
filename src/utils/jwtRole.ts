export interface JwtPayload {
  sub?: string;
  exp?: number;
  iat?: number;
  role?: unknown;
  roles?: unknown;
  authorities?: unknown;
  [key: string]: unknown;
}

/**
 * Decodes a base64url-encoded UTF-8 string safely in both browser and Node environments.
 */
function decodeBase64Url(segment: string): string | null {
  if (!segment || typeof segment !== 'string') {
    return null;
  }

  try {
    const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
    const padLength = (4 - (normalized.length % 4)) % 4;
    const padded = normalized + '='.repeat(padLength);

    if (typeof Buffer !== 'undefined') {
      return Buffer.from(padded, 'base64').toString('utf8');
    }

    if (typeof atob === 'function') {
      const binary = atob(padded);
      const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Safely parses the JSON payload of a JWT token without throwing on malformed inputs.
 */
export function parseJwtPayload(token: string | null | undefined): JwtPayload | null {
  if (!token || typeof token !== 'string') {
    return null;
  }

  const trimmed = token.trim();
  const parts = trimmed.split('.');
  if (parts.length !== 3 || !parts[1]) {
    return null;
  }

  const decoded = decodeBase64Url(parts[1]);
  if (!decoded) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(decoded);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    return parsed as JwtPayload;
  } catch {
    return null;
  }
}

/**
 * Returns true if the token is missing, malformed, or past its `exp` timestamp.
 */
export function isTokenExpired(
  token: string | null | undefined,
  nowMs: number = Date.now()
): boolean {
  const payload = parseJwtPayload(token);
  if (!payload) {
    return true;
  }

  if (payload.exp === undefined) {
    return false;
  }

  if (typeof payload.exp !== 'number' || !Number.isFinite(payload.exp)) {
    return true;
  }

  return payload.exp * 1000 <= nowMs;
}

function addNormalizedRole(target: Set<string>, rawRole: unknown): void {
  if (typeof rawRole !== 'string') {
    return;
  }

  const normalized = rawRole.trim().toUpperCase();
  if (!normalized) {
    return;
  }

  target.add(normalized);
  if (normalized.startsWith('ROLE_') && normalized.length > 5) {
    target.add(normalized.slice(5));
  }
}

function collectRoleClaim(target: Set<string>, claim: unknown): void {
  if (typeof claim === 'string') {
    addNormalizedRole(target, claim);
    return;
  }

  if (!Array.isArray(claim)) {
    return;
  }

  for (const entry of claim) {
    if (typeof entry === 'string') {
      addNormalizedRole(target, entry);
    } else if (entry && typeof entry === 'object' && 'authority' in entry) {
      addNormalizedRole(target, (entry as { authority?: unknown }).authority);
    }
  }
}

/**
 * Extracts normalized uppercase roles from `role`, `roles`, and `authorities` claims.
 * Preserves original uppercase values (e.g. `ROLE_ADMIN`) and adds unprefixed forms (`ADMIN`).
 */
export function extractUserRoles(token: string | null | undefined): string[] {
  const payload = parseJwtPayload(token);
  if (!payload) {
    return [];
  }

  const roles = new Set<string>();
  collectRoleClaim(roles, payload.role);
  collectRoleClaim(roles, payload.roles);
  collectRoleClaim(roles, payload.authorities);

  return Array.from(roles);
}
