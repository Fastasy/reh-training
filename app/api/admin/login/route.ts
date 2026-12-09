/**
 * Admin login / logout.
 *
 * POST   /api/admin/login  { password } → sets the signed session cookie
 * DELETE /api/admin/login            → clears it (sign out)
 *
 * Fails closed: if ADMIN_PASSWORD is unset, no password can ever match. A small
 * in-memory attempt limit plus a fixed delay on failure slows brute force; the real
 * defence is a long password and the constant-time compare in lib/admin-session.
 */

import { NextResponse } from "next/server";
import { endAdminSession, startAdminSession } from "@/lib/admin-auth";
import { adminConfigured, verifyPassword } from "@/lib/admin-session";

export const dynamic = "force-dynamic";

const MAX_ATTEMPTS = 8;
const WINDOW_MS = 10 * 60_000;
const attempts = new Map<string, { count: number; resetAt: number }>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "local";
}

export async function POST(request: Request) {
  const key = clientKey(request);
  const now = Date.now();
  const record = attempts.get(key);

  if (record && record.resetAt > now && record.count >= MAX_ATTEMPTS) {
    return NextResponse.json(
      { error: "Too many attempts. Please wait a few minutes." },
      { status: 429 },
    );
  }

  let password: unknown;
  try {
    const body = (await request.json()) as { password?: unknown };
    password = body?.password;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!adminConfigured() || !verifyPassword(password)) {
    attempts.set(key, {
      count: record && record.resetAt > now ? record.count + 1 : 1,
      resetAt: record && record.resetAt > now ? record.resetAt : now + WINDOW_MS,
    });
    await new Promise((resolve) => setTimeout(resolve, 400));
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  attempts.delete(key);
  const started = await startAdminSession();
  if (!started) {
    return NextResponse.json(
      { error: "Admin access is not configured on the server yet." },
      { status: 500 },
    );
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  await endAdminSession();
  return NextResponse.json({ ok: true });
}
