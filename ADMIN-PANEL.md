# RSTL Centre — Website admin panel

A password-gated admin area for the client, at `/admin`, that answers two questions:

1. **What has been published?** Every article live on the site, with its category, date,
   length, word count and 28-day view count (`/admin/articles`).
2. **How is the site performing?** Live traffic and lead figures from the Google
   Analytics 4 property (`/admin`).

Built 2026-12-07. No new dependencies — the GA4 Data API is called over `fetch` with a
self-minted access token.

## Routes

| Route | What it is |
|---|---|
| `/admin/login` | Password gate (public) |
| `/admin` | Overview: KPIs, traffic trend, enquiries, top pages, channels, devices, recent articles |
| `/admin/articles` | Every published article + per-article views |
| `GET /api/admin/stats` | The dashboard payload as JSON (session-gated) |
| `POST /api/admin/login` | Sets the session cookie |
| `DELETE /api/admin/login` | Signs out |

## How access works

- **`ADMIN_PASSWORD`** is the gate. Unset ⇒ nobody can sign in (the panel fails closed).
- The session is a stateless HMAC-SHA256-signed cookie (`rstl_admin_session`, httpOnly,
  7 days, `secure` in production). Signing key is `ADMIN_SESSION_SECRET` when set,
  otherwise derived from `ADMIN_PASSWORD` — so one variable is enough, two is stronger.
- **Two independent checks.** `proxy.ts` (Next 16's renamed Middleware) turns
  unauthenticated `/admin` requests into a redirect and `/api/admin` requests into a 401;
  the admin layout and every `/api/admin` route *also* verify the session. Neither is a
  single point of failure.
- Login failures are rate-limited (8 per 10 minutes per IP) with a fixed delay, on top of
  a constant-time password compare. The rate limiter is in-process — a speed bump, not a
  wall; the real defence is a long password.

## The panel is isolated from the marketing site

`components/SiteChrome.tsx` picks the shell by path. On `/admin/*` it renders **no**
marketing header/footer/quote-float **and no GTM, GA4 or PostHog** — so the client's own
visits to the panel never land in the property they are reading. (PostHog used to
initialise at module scope, which fired it on admin too; that was moved into the component
effect — see `components/PostHogTracker.tsx`.)

## Connecting Google Analytics

The panel reads property **`565234623`** (`G-18B7CB3S1E`). Credentials resolve in this
order — first match wins (`lib/ga4.ts`):

### Option A — service account (recommended; never expires)

1. Google Cloud console → project **`gen-lang-client-0388682864`** → **IAM & Admin →
   Service Accounts → Create service account** (name it `rstl-ga4-reader`).
2. Open it → **Keys → Add key → Create new key → JSON** → download the file.
3. Google Analytics → **Admin → Property access management → Add user** → paste the
   service account's `client_email` → role **Viewer**.
4. Base64 the key and set it in all three Vercel environments:

   ```bash
   printf '%s' "$(base64 -w0 ~/Downloads/rstl-ga4-reader.json)" \
     | vercel env add GA4_SERVICE_ACCOUNT_JSON production
   printf '%s' "$(base64 -w0 ~/Downloads/rstl-ga4-reader.json)" \
     | vercel env add GA4_SERVICE_ACCOUNT_JSON preview
   printf '%s' "$(base64 -w0 ~/Downloads/rstl-ga4-reader.json)" \
     | vercel env add GA4_SERVICE_ACCOUNT_JSON development
   ```

### Option B — OAuth refresh token (interim; works today)

Reuses the analytics kit's desktop client. **Caveat:** the consent screen is in *Testing*
mode, so its refresh tokens expire every 7 days — fine for an interim, not for
production.

```bash
# values are in ~/.config/ga4/token.json
printf '%s' "<client_id>"     | vercel env add GA4_CLIENT_ID production
printf '%s' "<client_secret>" | vercel env add GA4_CLIENT_SECRET production
printf '%s' "<refresh_token>" | vercel env add GA4_REFRESH_TOKEN production
```

### Local development

With no env vars set, the client falls back to `~/.config/ga4/token.json` in
non-production. `GA4_PROPERTY_ID` overrides the default property (rarely needed).

If no credential resolves, the panel shows a clear "Google Analytics is not connected"
notice rather than inventing numbers.

## Required environment variables (Vercel)

| Variable | Required | Notes |
|---|---|---|
| `ADMIN_PASSWORD` | **yes** | The client's admin password. Unset ⇒ panel locked. |
| `ADMIN_SESSION_SECRET` | recommended | Signs the session cookie. Unset ⇒ derived from `ADMIN_PASSWORD`. |
| `GA4_SERVICE_ACCOUNT_JSON` | yes (one of A/B) | Base64 of a service-account key. |
| `GA4_CLIENT_ID` / `GA4_CLIENT_SECRET` / `GA4_REFRESH_TOKEN` | alt to A | OAuth interim path. |
| `GA4_PROPERTY_ID` | no | Defaults to `565234623`. |

Set each for **production, preview and development**, then redeploy.

## Verification

```bash
npx tsc --noEmit && npm run build        # types + build (124 pages)
```

End-to-end, against the real property (run against `next start`):

```bash
# unauthenticated → redirected / 401
curl -sI  localhost:3000/admin            | head -1
curl -s -o /dev/null -w '%{http_code}\n'  localhost:3000/api/admin/stats

# sign in and read the payload
JAR=$(mktemp)
curl -s -c $JAR -X POST localhost:3000/api/admin/login \
  -H 'Content-Type: application/json' -d "{\"password\":\"$ADMIN_PASSWORD\"}"
curl -s -b $JAR localhost:3000/api/admin/stats | python3 -m json.tool | head -40
```

Verified 2026-12-07 against the live property: 15/15 checks green, real figures returned
(113 users / 147 sessions / 252 views over 28 days, 17 daily points, 8 article pages,
zero report errors), no console errors, no horizontal overflow at 390px, and the marketing
home page unchanged.

## Notes & limitations

- **Standard-report lag.** GA4 standard reports are day-granular and lag past midnight, so
  the window ends **yesterday** and says so. There is no rolling "last 24h".
- **Rate limits.** The Data API rate-limits hard on this account (429/504 on dimensioned
  reports). Every report retries with backoff, and the assembled payload is cached
  in-process for 10 minutes. If one section still fails it is named on the page and the
  rest renders.
- **The prior-period delta is blank** while the property is young: the window before
  2026-11-20 has no data, so deltas read "—" rather than a fabricated "+N".
- **Pre-existing, unrelated:** the marketing site's PostHog proxy 400s on
  `/ph/array/<token>/config` (confirmed on production too). It is not caused by this work
  and the panel does not touch it.
- **Nothing alerts anyone if GA4 breaks.** The panel shows the failure in place; a
  watchdog (`broad_check.py` via the GA4 cron) is the server-side counterpart.
