/**
 * Admin session tokens — pure crypto, no Next.js imports.
 *
 * Kept separate from `lib/admin-auth.ts` on purpose: `proxy.ts` runs on the nodejs
 * runtime and must not pull `next/headers` into its module graph. Everything here is
 * dependency-free and safe to import from a proxy, a route handler or a server component.
 *
 * The session is a stateless, HMAC-SHA256-signed token stored in an httpOnly cookie:
 *
 *     <expiresAtMs>.<nonce>.<base64url signature>
 *
 * Signing key resolution (fail closed):
 *   1. ADMIN_SESSION_SECRET when set.
 *   2. Otherwise derived from ADMIN_PASSWORD, so a one-variable setup still signs.
 *   If neither is set, nothing can be signed and no session is ever accepted — the whole
 *   admin surface stays locked rather than pretending to work.
 */

import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "rstl_admin_session";

/** Sessions last a week; a client-facing dashboard does not need shorter. */
export const ADMIN_SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function signingKey(): Buffer | null {
  const secret = process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD;
  if (!secret) return null;
  // A fixed context string keeps the derived key distinct from any other use of the same
  // secret, and means rotating the password rotates the session key with it.
  return createHmac("sha256", "rstl-admin-session-v1").update(secret).digest();
}

function sign(payload: string): string | null {
  const key = signingKey();
  if (!key) return null;
  return createHmac("sha256", key).update(payload).digest("base64url");
}

/** Mint a fresh session token, or null when no secret is configured (fail closed). */
export function createSessionToken(now = Date.now()): string | null {
  const expiresAt = now + ADMIN_SESSION_TTL_MS;
  const nonce = randomBytes(8).toString("base64url");
  const payload = `${expiresAt}.${nonce}`;
  const signature = sign(payload);
  if (!signature) return null;
  return `${payload}.${signature}`;
}

/** Constant-time verification of a session token. Never throws. */
export function verifySessionToken(
  token: string | undefined | null,
  now = Date.now(),
): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [expiresStr, nonce, signature] = parts;
  const expiresAt = Number(expiresStr);
  if (!Number.isFinite(expiresAt) || expiresAt <= now) return false;

  const expected = sign(`${expiresStr}.${nonce}`);
  if (!expected) return false;

  const given = Buffer.from(signature);
  const want = Buffer.from(expected);
  if (given.length !== want.length) return false;
  return timingSafeEqual(given, want);
}

/** True when a password gate is configured at all. */
export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

/**
 * Compare a submitted password against ADMIN_PASSWORD in constant time.
 * Length mismatch short-circuits to false but still runs a dummy comparison so the
 * response time does not leak the password length.
 */
export function verifyPassword(candidate: unknown): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  if (typeof candidate !== "string" || candidate.length === 0) return false;

  const given = Buffer.from(candidate);
  const want = Buffer.from(expected);
  if (given.length !== want.length) {
    timingSafeEqual(want, want);
    return false;
  }
  return timingSafeEqual(given, want);
}
