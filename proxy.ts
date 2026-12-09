/**
 * Proxy (Next.js 16's renamed Middleware) — the optimistic gate for the admin surface.
 *
 * This is a *fast* pre-check: it verifies the signed session cookie and turns
 * unauthenticated /admin requests into a redirect and unauthenticated /api/admin
 * requests into a 401, before any page or route handler runs. It is deliberately thin —
 * per the Next docs, proxy is not a full authorization layer — so the admin layout and
 * every /api/admin route re-verify the session themselves. Two independent checks, no
 * single point of failure.
 *
 * Runtime is nodejs (proxy cannot use edge), so the shared crypto in lib/admin-session
 * is available here.
 */

import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/admin-session";

/** Paths that must stay reachable without a session. */
const PUBLIC_PATHS = ["/admin/login", "/api/admin/login"];

function isPublic(pathname: string): boolean {
  return PUBLIC_PATHS.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

export function proxy(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  if (isPublic(pathname)) return NextResponse.next();

  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (verifySessionToken(token)) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "unauthorised" }, { status: 401 });
  }

  const url = request.nextUrl.clone();
  url.pathname = "/admin/login";
  url.search = pathname === "/admin" ? "" : `?next=${encodeURIComponent(pathname)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin", "/api/admin/:path*"],
};
