/**
 * Assembles the RSTL admin dashboard payload from the GA4 Data API.
 *
 * One place that knows which reports the dashboard needs and how to shape them, so the
 * Overview page, the Articles page and the /api/admin/stats route all read the same
 * numbers. Reports are wrapped so a single failing section is named rather than blowing
 * up the page, and the whole payload is cached in-process for a few minutes.
 *
 * Lead events are the site's own conversion events (see lib/analytics.ts) — the same
 * names the GA4 property already receives, so nothing here is invented.
 *
 * NOTE on totals: the Data API returns a single aggregate row for a no-dimension report
 * even when several date ranges are requested, so the current and prior periods are
 * fetched as two separate reports rather than parsed out of one.
 */

import {
  GA4_PROPERTY_ID,
  ga4CredentialMode,
  readableDate,
  runReport,
  sastDate,
  type Ga4Report,
} from "@/lib/ga4";

/** The events that count as a lead or a lead attempt on this site. */
const LEAD_EVENTS = new Set([
  "quote_request",
  "quote_request_unconfirmed",
  "phone_call_click",
  "whatsapp_click",
  "email_click",
  "booking_cta_click",
]);

/** Events worth highlighting even though they are not leads. */
const NOTABLE_EVENTS = new Set(["article_view", "course_page_view", "course_search"]);

export type StatDelta = {
  current: number;
  previous: number | null;
  /** Current minus previous, or null when there is no comparable prior period. */
  change: number | null;
};

export type AdminStats = {
  connected: boolean;
  credentialMode: ReturnType<typeof ga4CredentialMode>;
  propertyId: string;
  generatedAt: string;
  window: {
    days: number;
    start: string;
    end: string;
    prevStart: string;
    prevEnd: string;
    label: string;
    previousLabel: string;
  };
  traffic: {
    users: StatDelta;
    sessions: StatDelta;
    pageViews: StatDelta;
    newUsers: StatDelta;
    avgSessionSeconds: number;
    engagementRate: number;
  } | null;
  daily: { date: string; users: number; sessions: number; views: number }[];
  events: { name: string; count: number; isLead: boolean; notable: boolean }[];
  leadTotal: number;
  topPages: { path: string; views: number; users: number }[];
  articlePages: { path: string; views: number; users: number }[];
  channels: { channel: string; sessions: number; users: number }[];
  devices: { device: string; users: number }[];
  /** Names of sections the API could not return this run. */
  errors: string[];
};

const CACHE_TTL_MS = 10 * 60_000;
let cache: { key: string; expiresAt: number; value: AdminStats } | null = null;

function delta(current: number, previous: number | null): StatDelta {
  return {
    current,
    previous,
    change: previous === null ? null : current - previous,
  };
}

function num(value: number | undefined): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

const TOTALS_METRICS = [
  { name: "activeUsers" },
  { name: "sessions" },
  { name: "screenPageViews" },
  { name: "newUsers" },
  { name: "averageSessionDuration" },
  { name: "engagementRate" },
];

export async function getAdminStats(days = 28): Promise<AdminStats> {
  const key = `days=${days}`;
  if (cache && cache.key === key && cache.expiresAt > Date.now()) {
    return cache.value;
  }

  const end = sastDate(1); // yesterday — complete days only
  const start = sastDate(days);
  const prevEnd = sastDate(days + 1);
  const prevStart = sastDate(days * 2);

  const errors: string[] = [];
  const credentialMode = ga4CredentialMode();

  const collect = async (name: string, report: Promise<Ga4Report | null>) => {
    const result = await report;
    if (!result) errors.push(name);
    return result;
  };

  const [
    totalsNow,
    totalsPrev,
    daily,
    events,
    pages,
    articles,
    channels,
    devices,
  ] = await Promise.all([
    collect("traffic", runReport({ dateRanges: [{ startDate: start, endDate: end }], metrics: TOTALS_METRICS })),
    collect("traffic (previous period)", runReport({ dateRanges: [{ startDate: prevStart, endDate: prevEnd }], metrics: TOTALS_METRICS })),
    collect(
      "daily trend",
      runReport({
        dateRanges: [{ startDate: start, endDate: end }],
        dimensions: [{ name: "date" }],
        metrics: [{ name: "activeUsers" }, { name: "sessions" }, { name: "screenPageViews" }],
        limit: 400,
      }),
    ),
    collect(
      "events",
      runReport({
        dateRanges: [{ startDate: start, endDate: end }],
        dimensions: [{ name: "eventName" }],
        metrics: [{ name: "eventCount" }],
        limit: 60,
        orderBys: [{ metric: { metricName: "eventCount" }, desc: true }],
      }),
    ),
    collect(
      "top pages",
      runReport({
        dateRanges: [{ startDate: start, endDate: end }],
        dimensions: [{ name: "pagePath" }],
        metrics: [{ name: "screenPageViews" }, { name: "activeUsers" }],
        limit: 20,
        orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
      }),
    ),
    collect(
      "article pages",
      runReport({
        dateRanges: [{ startDate: start, endDate: end }],
        dimensions: [{ name: "pagePath" }],
        metrics: [{ name: "screenPageViews" }, { name: "activeUsers" }],
        limit: 50,
        orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
        dimensionFilter: {
          filter: {
            fieldName: "pagePath",
            stringFilter: { matchType: "BEGINS_WITH", value: "/articles/" },
          },
        },
      }),
    ),
    collect(
      "channels",
      runReport({
        dateRanges: [{ startDate: start, endDate: end }],
        dimensions: [{ name: "sessionDefaultChannelGroup" }],
        metrics: [{ name: "sessions" }, { name: "activeUsers" }],
        limit: 10,
        orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
      }),
    ),
    collect(
      "devices",
      runReport({
        dateRanges: [{ startDate: start, endDate: end }],
        dimensions: [{ name: "deviceCategory" }],
        metrics: [{ name: "activeUsers" }],
        limit: 5,
        orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
      }),
    ),
  ]);

  // ── traffic ─────────────────────────────────────────────────────────────────
  let traffic: AdminStats["traffic"] = null;
  if (totalsNow && totalsNow.rows.length > 0) {
    const current = totalsNow.rows[0];
    const prior = totalsPrev?.rows[0] ?? null;
    const prev = (i: number): number | null => (prior ? num(prior.metrics[i]) : null);
    traffic = {
      users: delta(num(current.metrics[0]), prev(0)),
      sessions: delta(num(current.metrics[1]), prev(1)),
      pageViews: delta(num(current.metrics[2]), prev(2)),
      newUsers: delta(num(current.metrics[3]), prev(3)),
      avgSessionSeconds: Math.round(num(current.metrics[4])),
      engagementRate: num(current.metrics[5]),
    };
  }

  // ── daily ───────────────────────────────────────────────────────────────────
  const dailyRows = (daily?.rows ?? [])
    .map((row) => ({
      date: row.dimensions[0],
      users: num(row.metrics[0]),
      sessions: num(row.metrics[1]),
      views: num(row.metrics[2]),
    }))
    .sort((a, b) => (a.date < b.date ? -1 : 1));

  // ── events ──────────────────────────────────────────────────────────────────
  const eventRows = (events?.rows ?? []).map((row) => {
    const name = row.dimensions[0] ?? "(unknown)";
    return {
      name,
      count: num(row.metrics[0]),
      isLead: LEAD_EVENTS.has(name),
      notable: NOTABLE_EVENTS.has(name),
    };
  });
  const leadTotal = eventRows
    .filter((e) => e.isLead)
    .reduce((sum, e) => sum + e.count, 0);

  // ── pages ───────────────────────────────────────────────────────────────────
  const topPages = (pages?.rows ?? []).map((row) => ({
    path: row.dimensions[0] || "/",
    views: num(row.metrics[0]),
    users: num(row.metrics[1]),
  }));

  const articlePages = (articles?.rows ?? []).map((row) => ({
    path: row.dimensions[0],
    views: num(row.metrics[0]),
    users: num(row.metrics[1]),
  }));

  // ── channels ────────────────────────────────────────────────────────────────
  const channelRows = (channels?.rows ?? []).map((row) => ({
    channel: row.dimensions[0] || "(unknown)",
    sessions: num(row.metrics[0]),
    users: num(row.metrics[1]),
  }));

  // ── devices ─────────────────────────────────────────────────────────────────
  const deviceRows = (devices?.rows ?? []).map((row) => ({
    device: row.dimensions[0] || "(unknown)",
    users: num(row.metrics[0]),
  }));

  const value: AdminStats = {
    connected: credentialMode !== "none",
    credentialMode,
    propertyId: GA4_PROPERTY_ID,
    generatedAt: new Date().toISOString(),
    window: {
      days,
      start,
      end,
      prevStart,
      prevEnd,
      label: `${readableDate(start)} – ${readableDate(end)}`,
      previousLabel: `${readableDate(prevStart)} – ${readableDate(prevEnd)}`,
    },
    traffic,
    daily: dailyRows,
    events: eventRows,
    leadTotal,
    topPages,
    articlePages,
    channels: channelRows,
    devices: deviceRows,
    errors,
  };

  cache = { key, expiresAt: Date.now() + CACHE_TTL_MS, value };
  return value;
}

/** Clear the in-process cache (used by the manual refresh action). */
export function clearStatsCache(): void {
  cache = null;
}
