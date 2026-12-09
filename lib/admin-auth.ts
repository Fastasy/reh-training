/**
 * Server-side admin session helpers for the App Router.
 *
 * The crypto lives in `lib/admin-session.ts`; this file only adds the cookie plumbing
 * that needs `next/headers`. Import from server components and route handlers, never
 * from `proxy.ts` (which reads the cookie off the request directly).
 */

import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  ADMIN_SESSION_TTL_MS,
  createSessionToken,
  verifySessionToken,
} from "@/lib/admin-session";

/** Read and verify the admin session from the incoming request cookies. */
export async function isAdminRequest(): Promise<boolean> {
  const jar = await cookies();
  return verifySessionToken(jar.get(ADMIN_COOKIE)?.value);
}

/** Start a session. Returns false when no secret is configured (fail closed). */
export async function startAdminSession(): Promise<boolean> {
  const token = createSessionToken();
  if (!token) return false;

  const jar = await cookies();
  jar.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(ADMIN_SESSION_TTL_MS / 1000),
  });
  return true;
}

/** End the session. */
export async function endAdminSession(): Promise<void> {
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
