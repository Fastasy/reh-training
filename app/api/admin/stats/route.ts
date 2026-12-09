/**
 * GET /api/admin/stats — the dashboard payload as JSON.
 *
 * Session-gated: verified here as well as in proxy.ts, so the data is unreachable even
 * if the proxy matcher is ever changed. Ruan can also pull it with curl for a quick
 * health check:
 *
 *   curl -H "Cookie: rstl_admin_session=<value>" https://www.rstlcentre.co.za/api/admin/stats
 */

import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { getAdminStats } from "@/lib/admin-stats";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "unauthorised" }, { status: 401 });
  }

  const url = new URL(request.url);
  const daysParam = Number(url.searchParams.get("days"));
  const days = [7, 14, 28, 90].includes(daysParam) ? daysParam : 28;

  const stats = await getAdminStats(days);
  return NextResponse.json(stats);
}
