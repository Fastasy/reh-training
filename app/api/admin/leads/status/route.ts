/**
 * POST /api/admin/leads/status — set a lead's CRM status ("contacted" and friends).
 *
 * Session-gated, like every other /api/admin route, and re-verified here rather than
 * trusted to the proxy. The lead's own record is never modified: this writes the mutable
 * overlay in lib/leads-store.ts.
 */

import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { isLeadId, isLeadStatus, setLeadStatus } from "@/lib/leads-store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "unauthorised" }, { status: 401 });
  }

  let body: { id?: unknown; status?: unknown };
  try {
    body = (await request.json()) as { id?: unknown; status?: unknown };
  } catch {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }

  if (!isLeadId(body.id)) {
    return NextResponse.json({ error: "invalid lead id" }, { status: 400 });
  }
  if (!isLeadStatus(body.status)) {
    return NextResponse.json({ error: "invalid status" }, { status: 400 });
  }

  const result = await setLeadStatus(body.id, body.status);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 502 });
  }
  return NextResponse.json({ ok: true, status: body.status });
}
