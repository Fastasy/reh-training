/**
 * GA4 Data API client for the RSTL Centre admin panel — zero dependencies.
 *
 * Talks to the Google Analytics Data API (v1beta) over `fetch`, and mints its own
 * access token so no `google-auth-library` is needed on the serverless side.
 *
 * ── Credentials ──────────────────────────────────────────────────────────────
 * Resolved in this order, first match wins:
 *
 *   1. GA4_SERVICE_ACCOUNT_JSON  — base64 of a Google service-account key JSON.
 *      The durable production choice: the service account's client_email is added
 *      as a Viewer on the GA4 property, and the key never expires. Raw JSON is also
 *      accepted if it starts with "{" (handy for local testing).
 *   2. GA4_CLIENT_ID + GA4_CLIENT_SECRET + GA4_REFRESH_TOKEN — the OAuth desktop
 *      client the analytics kit already uses. Works today, but refresh tokens issued
 *      from a consent screen still in "Testing" expire after 7 days, so treat this as
 *      an interim path and move to the service account for production.
 *   3. Local dev only: ~/.config/ga4/token.json (the kit's authorized_user file).
 *      Never available on Vercel; it exists so the panel can be verified locally
 *      against the real property before any credentials are set in Vercel.
 *
 * When none resolve, `getGa4AccessToken()` returns null and the dashboard shows a
 * clear "not connected" state rather than inventing numbers.
 *
 * ── Robustness ───────────────────────────────────────────────────────────────
 * The Data API rate-limits hard on this account (504 DEADLINE_EXCEEDED / 429
 * RESOURCE_EXHAUSTED on dimensioned reports). Every report call is wrapped in
 * retry-with-backoff, and the assembled dashboard payload is cached in-process.
 * If any one report fails after retries, that section is reported as unavailable and
 * the rest of the dashboard still renders.
 */

import { createSign } from "node:crypto";
import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

const DATA_API = "https://analyticsdata.googleapis.com/v1beta";
const OAUTH_URI = "https://oauth2.googleapis.com/token";
const SCOPE = "https://www.googleapis.com/auth/analytics.readonly";

/** A hung Google request must not hang the dashboard — every call gets a hard ceiling. */
const FETCH_TIMEOUT_MS = 15_000;

/** The RSTL Centre property, from the analytics kit's measurement_ids.json. */
export const GA4_PROPERTY_ID = process.env.GA4_PROPERTY_ID || "565234623";

// ─────────────────────────── date helpers (SAST) ────────────────────────────

const SAST_OFFSET_MIN = 2 * 60;

/**
 * ISO date (YYYY-MM-DD) for `daysAgo` days back from today, in the property's timezone
 * (Africa/Johannesburg, UTC+2). `daysAgo(0)` is today, `daysAgo(1)` is yesterday.
 */
export function sastDate(daysAgo = 0): string {
  const now = new Date();
  const shifted = new Date(
    now.getTime() + SAST_OFFSET_MIN * 60_000 - daysAgo * 86_400_000,
  );
  return shifted.toISOString().slice(0, 10);
}

/** Readable "12 Nov 2026" from an ISO date. */
export function readableDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}

// ──────────────────────────── credential resolution ─────────────────────────

type AuthorizedUser = {
  client_id: string;
  client_secret: string;
  refresh_token: string;
  token_uri?: string;
};

type ServiceAccount = {
  client_email: string;
  private_key: string;
  token_uri?: string;
};

let tokenCache: { value: string; expiresAt: number } | null = null;

function decodeServiceAccount(): ServiceAccount | null {
  const raw = process.env.GA4_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  try {
    const text = raw.trim().startsWith("{")
      ? raw
      : Buffer.from(raw, "base64").toString("utf8");
    const parsed = JSON.parse(text) as ServiceAccount;
    if (!parsed.client_email || !parsed.private_key) return null;
    return parsed;
  } catch {
    return null;
  }
}

function oauthFromEnv(): AuthorizedUser | null {
  const client_id = process.env.GA4_CLIENT_ID;
  const client_secret = process.env.GA4_CLIENT_SECRET;
  const refresh_token = process.env.GA4_REFRESH_TOKEN;
  if (!client_id || !client_secret || !refresh_token) return null;
  return { client_id, client_secret, refresh_token };
}

async function oauthFromFile(): Promise<AuthorizedUser | null> {
  if (process.env.NODE_ENV === "production") return null;
  try {
    const path = join(homedir(), ".config", "ga4", "token.json");
    const parsed = JSON.parse(await readFile(path, "utf8")) as AuthorizedUser;
    if (parsed.client_id && parsed.client_secret && parsed.refresh_token) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function b64url(input: string): string {
  return Buffer.from(input).toString("base64url");
}

async function serviceAccountToken(sa: ServiceAccount): Promise<string> {
  const tokenUri = sa.token_uri || OAUTH_URI;
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: SCOPE,
      aud: tokenUri,
      iat: now,
      exp: now + 3600,
    }),
  );
  const signingInput = `${header}.${claim}`;
  const signer = createSign("RSA-SHA256");
  signer.update(signingInput);
  const signature = signer.sign(sa.private_key).toString("base64url");
  const assertion = `${signingInput}.${signature}`;

  const res = await fetch(tokenUri, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`GA4 service-account token failed: ${res.status} ${await res.text()}`);
  }
  const json = (await res.json()) as { access_token?: string };
  if (!json.access_token) throw new Error("GA4 service-account token: no access_token");
  return json.access_token;
}

async function refreshOauthToken(auth: AuthorizedUser): Promise<string> {
  const res = await fetch(auth.token_uri || OAUTH_URI, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: auth.client_id,
      client_secret: auth.client_secret,
      refresh_token: auth.refresh_token,
      grant_type: "refresh_token",
    }),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`GA4 OAuth refresh failed: ${res.status} ${await res.text()}`);
  }
  const json = (await res.json()) as { access_token?: string; expires_in?: number };
  if (!json.access_token) throw new Error("GA4 OAuth refresh: no access_token");
  return json.access_token;
}

/** True when any credential source is present. */
export function ga4Configured(): boolean {
  return Boolean(
    process.env.GA4_SERVICE_ACCOUNT_JSON ||
      (process.env.GA4_CLIENT_ID &&
        process.env.GA4_CLIENT_SECRET &&
        process.env.GA4_REFRESH_TOKEN) ||
      process.env.NODE_ENV !== "production",
  );
}

/** Which credential path is in play — surfaced in the panel's status line. */
export function ga4CredentialMode(): "service_account" | "oauth" | "local_file" | "none" {
  if (decodeServiceAccount()) return "service_account";
  if (oauthFromEnv()) return "oauth";
  if (process.env.NODE_ENV !== "production") return "local_file";
  return "none";
}

/**
 * Mint (or reuse a cached) access token. Returns null when nothing is configured, and
 * NEVER throws: a failed credential mint must degrade to "this section has no data",
 * not crash the page. A Google blip should not take the client's dashboard down.
 */
export async function getGa4AccessToken(): Promise<string | null> {
  if (tokenCache && tokenCache.expiresAt > Date.now() + 30_000) {
    return tokenCache.value;
  }

  try {
    let value: string | null = null;

    const sa = decodeServiceAccount();
    if (sa) {
      value = await serviceAccountToken(sa);
    } else {
      const auth = oauthFromEnv() || (await oauthFromFile());
      if (auth) value = await refreshOauthToken(auth);
    }

    if (!value) return null;
    // Access tokens live an hour; cache a little under that.
    tokenCache = { value, expiresAt: Date.now() + 50 * 60_000 };
    return value;
  } catch (error) {
    console.warn(
      `[ga4] credential mint failed: ${error instanceof Error ? error.message : String(error)}`,
    );
    return null;
  }
}

// ──────────────────────────── report execution ──────────────────────────────

export type Ga4Row = { dimensions: string[]; metrics: number[] };

export type Ga4Report = {
  dimensions: string[];
  metrics: string[];
  rows: Ga4Row[];
};

type ReportBody = {
  dateRanges: { startDate: string; endDate: string; name?: string }[];
  dimensions?: { name: string }[];
  metrics: { name: string }[];
  limit?: number;
  orderBys?: { metric: { metricName: string }; desc?: boolean }[];
  dimensionFilter?: Record<string, unknown>;
};

const BACKOFF_MS = [0, 900, 2500, 5000];

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * Run one report with retry/backoff. Returns null (never throws) when the API stays
 * unavailable, so a single flaky section cannot blank the whole dashboard.
 */
export async function runReport(body: ReportBody): Promise<Ga4Report | null> {
  const token = await getGa4AccessToken();
  if (!token) return null;

  const url = `${DATA_API}/properties/${GA4_PROPERTY_ID}:runReport`;
  let lastError = "";

  for (const wait of BACKOFF_MS) {
    if (wait) await sleep(wait);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        cache: "no-store",
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });

      if (res.status === 429 || res.status >= 500) {
        lastError = `${res.status}`;
        continue; // transient — back off and retry
      }
      if (!res.ok) {
        lastError = `${res.status} ${await res.text()}`;
        break; // 4xx that is not 429: a real problem, do not hammer it
      }

      const json = (await res.json()) as {
        dimensionHeaders?: { name: string }[];
        metricHeaders?: { name: string }[];
        rows?: {
          dimensionValues?: { value: string }[];
          metricValues?: { value: string }[];
        }[];
      };

      return {
        dimensions: (json.dimensionHeaders ?? []).map((d) => d.name),
        metrics: (json.metricHeaders ?? []).map((m) => m.name),
        rows: (json.rows ?? []).map((row) => ({
          dimensions: (row.dimensionValues ?? []).map((d) => d.value),
          metrics: (row.metricValues ?? []).map((m) => Number(m.value || 0)),
        })),
      };
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
  }

  console.warn(`[ga4] report failed after retries: ${lastError}`);
  return null;
}
