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

import { del, get, list, put } from "@vercel/blob";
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

// ───────────────────────── CRM overlay ─────────────────────────
//
// Leads themselves are append-only records (written once, never rewritten). The "has he
// contacted this one?" state is a MUTABLE OVERLAY held as a small JSON document, keyed by
// lead id, so the original enquiry is never touched.
//
// Each save writes a NEW, uniquely-named blob and reads back the newest, rather than
// overwriting one pathname. Overwriting a path is served stale from Vercel's CDN (a blob is
// cached for a month by default, and read-modify-write against a stale copy silently
// corrupts the document) — measured directly against the store on 2026-12-09. A fresh
// pathname has no cache entry, so a save is visible on the very next read. Older versions
// are pruned to the newest three.

export const LEAD_STATUSES = ["new", "contacted", "won", "lost"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const LEAD_STATUS_LABEL: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  won: "Won",
  lost: "Lost",
};

export type LeadState = { status: LeadStatus; updatedAt: string };
export type LeadStateMap = Record<string, LeadState>;

const STATE_PREFIX = "lead-state/";
const KEEP_VERSIONS = 3;

export function isLeadStatus(value: unknown): value is LeadStatus {
  return typeof value === "string" && (LEAD_STATUSES as readonly string[]).includes(value);
}

export function isLeadId(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9-]{1,64}$/.test(value);
}

function newestFirst<T extends { uploadedAt: Date | string }>(blobs: T[]): T[] {
  return [...blobs].sort(
    (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime(),
  );
}

/** Read the CRM overlay. A missing document simply means nothing has been actioned yet. */
export async function readLeadStates(): Promise<LeadStateMap> {
  try {
    const { blobs } = await list({ prefix: STATE_PREFIX, limit: 100 });
    if (blobs.length === 0) return {};
    const res = await get(newestFirst(blobs)[0].url, { access: "private" });
    if (!res) return {};
    const text = await new Response(res.stream).text();
    if (!text) return {};
    const parsed = JSON.parse(text) as LeadStateMap;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    console.error(
      "readLeadStates failed",
      error instanceof Error ? error.message : String(error),
    );
    return {};
  }
}

/** Set one lead's status and persist the overlay as a new version. */
export async function setLeadStatus(
  id: string,
  status: LeadStatus,
): Promise<{ ok: true; states: LeadStateMap } | { ok: false; error: string }> {
  try {
    const states = await readLeadStates();
    return await writeLeadStates({ ...states, [id]: { status, updatedAt: new Date().toISOString() } });
  } catch (error) {
    console.error(
      "setLeadStatus failed",
      error instanceof Error ? error.message : String(error),
    );
    return { ok: false, error: "Could not save the lead status." };
  }
}

/** Persist the whole overlay as a fresh version, then prune older ones. */
export async function writeLeadStates(
  states: LeadStateMap,
): Promise<{ ok: true; states: LeadStateMap } | { ok: false; error: string }> {
  try {
    const name = `${STATE_PREFIX}state-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`;
    await put(name, JSON.stringify(states), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      cacheControlMaxAge: 0,
    });

    // Keep the store tidy: only the newest few versions are ever read.
    try {
      const { blobs } = await list({ prefix: STATE_PREFIX, limit: 100 });
      const stale = newestFirst(blobs).slice(KEEP_VERSIONS);
      if (stale.length) await del(stale.map((b) => b.url));
    } catch {
      // Pruning is housekeeping; a failure must not fail the save.
    }

    return { ok: true, states };
  } catch (error) {
    console.error(
      "writeLeadStates failed",
      error instanceof Error ? error.message : String(error),
    );
    return { ok: false, error: "Could not save the lead status." };
  }
}
