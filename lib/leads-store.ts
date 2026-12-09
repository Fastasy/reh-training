/**
 * Reading stored leads — one place, shared by the public API route and the admin panel.
 *
 * Leads are written by `app/api/quote/route.ts` (and the older path) as JSON blobs under
 * `leads/` in Vercel Blob. This module lists and parses them; it holds no auth of its own,
 * so every caller is responsible for gating access (the API route checks a bearer token,
 * the admin page checks the session).
 *
 * Never log a record: these hold personal data (names, phone numbers, email addresses).
 */

import { get, list } from "@vercel/blob";
import type { LeadRecord } from "@/lib/leads";

const PREFIX = "leads/";
const MAX = 1000;

export type LeadsResult =
  | { ok: true; leads: LeadRecord[] }
  | { ok: false; error: string };

/** Newest first. Returns a result object rather than throwing so callers can degrade. */
export async function listLeads(): Promise<LeadsResult> {
  try {
    const { blobs } = await list({ prefix: PREFIX, limit: MAX });
    const leads: LeadRecord[] = [];

    for (const blob of blobs) {
      try {
        const result = await get(blob.url, { access: "private" });
        if (!result) continue;
        const text = await new Response(result.stream).text();
        leads.push(JSON.parse(text) as LeadRecord);
      } catch {
        // Skip an unreadable or corrupt blob rather than failing the whole list.
      }
    }

    leads.sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
    return { ok: true, leads };
  } catch (error) {
    console.error(
      "listLeads failed",
      error instanceof Error ? error.message : String(error),
    );
    return { ok: false, error: "Could not read stored leads." };
  }
}

/** Lead rows, oldest-first ordering only matters for counting; helper for summaries. */
export function courseLabel(courses: LeadRecord["courses"]): string {
  return courses
    .map((c) => (c.count && c.count !== "1" ? `${c.course} ×${c.count}` : c.course))
    .filter(Boolean)
    .join(", ");
}

/**
 * Summary figures for the leads screen. Kept here rather than in the component so the
 * "now" reference lives in a plain module (a React component must stay render-pure).
 */
export function summariseLeads(leads: LeadRecord[]): {
  total: number;
  last30: number;
  topCourse: [string, number] | undefined;
} {
  const now = Date.now();
  const last30 = leads.filter(
    (l) => now - new Date(l.created_at).getTime() < 30 * 86_400_000,
  ).length;

  const counts = new Map<string, number>();
  for (const lead of leads) {
    for (const c of lead.courses) {
      if (!c.course) continue;
      const n = Number(c.count) || 1;
      counts.set(c.course, (counts.get(c.course) ?? 0) + n);
    }
  }
  const topCourse = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];

  return { total: leads.length, last30, topCourse };
}
