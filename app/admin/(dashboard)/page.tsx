import type { Metadata } from "next";
import Link from "next/link";
import { getAdminStats } from "@/lib/admin-stats";
import { describeDelta, formatDuration, formatNumber, formatPercent, formatStamp } from "@/lib/admin-format";
import { ALL_ARTICLES, articleUrl } from "@/lib/articles";
import { BarList, EmptyState, Notice, Panel, StatStrip, type StatItem } from "@/components/admin/ui";
import TrendChart from "@/components/admin/TrendChart";
import RefreshButton from "@/components/admin/RefreshButton";

export const metadata: Metadata = {
  title: "Overview",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const RANGES = [7, 14, 28, 90];

export default async function AdminOverview({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  const params = await searchParams;
  const requested = Number(params.days);
  const days = RANGES.includes(requested) ? requested : 28;

  const stats = await getAdminStats(days);
  const baseline = `${days} days before`;
  // A brand-new property has no prior window, so change figures would be a fabricated
  // "+N from nothing". Show them only when there is something real to compare against.
  const hasPrior = stats.traffic?.users.previous !== null && stats.traffic?.users.previous !== undefined;

  const statItems: StatItem[] = stats.traffic
    ? [
        {
          label: "Active users",
          value: formatNumber(stats.traffic.users.current),
          delta: hasPrior ? describeDelta(stats.traffic.users.change) : undefined,
          baseline,
          lead: true,
        },
        {
          label: "Sessions",
          value: formatNumber(stats.traffic.sessions.current),
          delta: hasPrior ? describeDelta(stats.traffic.sessions.change) : undefined,
          baseline,
        },
        {
          label: "Page views",
          value: formatNumber(stats.traffic.pageViews.current),
          delta: hasPrior ? describeDelta(stats.traffic.pageViews.change) : undefined,
          baseline,
        },
        {
          label: "New users",
          value: formatNumber(stats.traffic.newUsers.current),
          delta: hasPrior ? describeDelta(stats.traffic.newUsers.change) : undefined,
          baseline,
        },
        {
          label: "Enquiries started",
          value: formatNumber(stats.leadTotal),
          baseline,
        },
      ]
    : [];

  const leadEvents = stats.events.filter((e) => e.isLead);
  // Both list panels are capped at five rows so the pair ends level — a sixth row here
  // leaves a ~50px blank band in the shorter card beside it.
  const topPages = stats.topPages.slice(0, 5);
  const channels = stats.channels.slice(0, 5);
  const deviceTotal = stats.devices.reduce((sum, d) => sum + d.users, 0) || 1;
  const recentArticles = ALL_ARTICLES.slice(0, 5);
  const articleViews = new Map(stats.articlePages.map((a) => [a.path, a.views]));

  return (
    <div className="flex flex-col gap-6">
      {/* ── title row ─────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold leading-tight tracking-[-0.01em] text-charcoal">
            Overview
          </h1>
          <p className="mt-1 text-sm text-dim">
            Traffic and enquiries for {stats.window.label}
            {stats.connected && <> · updated {formatStamp(stats.generatedAt)}</>}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-md border border-line bg-paper p-0.5">
            {RANGES.map((r) => (
              <Link
                key={r}
                href={`/admin?days=${r}`}
                aria-current={days === r ? "true" : undefined}
                className={`inline-flex h-7 items-center rounded px-2.5 text-xs font-medium transition-colors ${
                  days === r ? "bg-charcoal text-cream" : "text-dim hover:text-charcoal"
                }`}
              >
                {r}d
              </Link>
            ))}
          </div>
          <RefreshButton />
        </div>
      </div>

      {/* ── connection notices ────────────────────────────────────────────── */}
      {!stats.connected && (
        <Notice tone="warn" title="Google Analytics is not connected yet">
          The server has no GA4 credentials, so live figures cannot be shown. Set a service
          account (or OAuth) credential in the hosting environment and refresh.
        </Notice>
      )}
      {stats.connected && stats.errors.length > 0 && (
        <Notice tone="warn" title="Some figures did not load from Google Analytics">
          {stats.errors.join(", ")}. The rest of the page is current.
        </Notice>
      )}

      {/* ── KPIs ──────────────────────────────────────────────────────────── */}
      {stats.traffic ? (
        <StatStrip
          items={statItems}
          note={
            !hasPrior
              ? "Change figures appear once there is a full prior period to compare against."
              : undefined
          }
        />
      ) : (
        <EmptyState>No traffic figures available for this window.</EmptyState>
      )}

      {stats.traffic && (
        <p className="-mt-2 text-xs text-dim">
          Average visit lasted {formatDuration(stats.traffic.avgSessionSeconds)} and engaged on{" "}
          {formatPercent(stats.traffic.engagementRate)} of sessions.
        </p>
      )}

      {/* ── trend + leads ─────────────────────────────────────────────────── */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Panel
          title="Traffic over time"
          meta={`${stats.daily.length} days`}
          className="lg:col-span-8"
        >
          <TrendChart daily={stats.daily} />
        </Panel>

        <Panel
          title="Enquiries & conversions"
          meta={`${formatNumber(stats.leadTotal)} total`}
          className="lg:col-span-4"
        >
          {leadEvents.length > 0 ? (
            <BarList
              items={leadEvents.map((e) => ({
                label: labelForEvent(e.name),
                value: e.count,
                highlight: e.name === "quote_request",
              }))}
            />
          ) : (
            <EmptyState>No enquiry actions recorded in this window.</EmptyState>
          )}
          <p className="mt-4 border-t border-rule pt-3 text-xs leading-relaxed text-dim">
            Quotes, calls, WhatsApp, email and booking CTA clicks — the site&apos;s own lead
            events as received by Google Analytics.
          </p>
          <Link
            href="/admin/leads"
            className="mt-3 inline-block text-xs font-semibold text-charcoal underline decoration-line underline-offset-4 transition-colors hover:decoration-charcoal"
          >
            View stored leads
          </Link>
        </Panel>
      </div>

      {/* ── pages + channels ──────────────────────────────────────────────── */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Panel title="Pages people visit" meta="by views" className="lg:col-span-7">
          {topPages.length > 0 ? (
            <BarList
              items={topPages.map((p) => ({ label: p.path, value: p.views, note: `${formatNumber(p.users)} users` }))}
            />
          ) : (
            <EmptyState>No page views recorded in this window.</EmptyState>
          )}
        </Panel>

        <Panel title="Where visitors come from" meta="by sessions" className="lg:col-span-5">
          {channels.length > 0 ? (
            <BarList items={channels.map((c) => ({ label: c.channel, value: c.sessions }))} />
          ) : (
            <EmptyState>No channel data recorded in this window.</EmptyState>
          )}
        </Panel>
      </div>

      {/* ── devices ───────────────────────────────────────────────────────── */}
      <Panel title="Devices" meta={`${formatNumber(deviceTotal)} users`}>
        {stats.devices.length > 0 ? (
          <div className="flex flex-wrap gap-px overflow-hidden rounded-md border border-line bg-line">
            {stats.devices.map((d) => (
              <div key={d.device} className="min-w-[140px] flex-1 basis-[160px] bg-paper px-4 py-3">
                <p className="text-xs capitalize text-dim">{d.device}</p>
                <p className="mt-1.5 text-xl tabular-nums text-charcoal">
                  {formatNumber(d.users)}
                  <span className="ml-1.5 text-xs text-dim">{formatPercent(d.users / deviceTotal)}</span>
                </p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState>No device data recorded in this window.</EmptyState>
        )}
      </Panel>

      {/* ── articles snapshot ─────────────────────────────────────────────── */}
      <Panel
        title="Recently published"
        meta={`${ALL_ARTICLES.length} articles live`}
        action={
          <Link
            href="/admin/articles"
            className="text-xs font-semibold text-charcoal underline decoration-line underline-offset-4 transition-colors hover:decoration-charcoal"
          >
            View all
          </Link>
        }
      >
        <ul className="divide-y divide-rule">
          {recentArticles.map((a) => (
            <li key={a.slug} className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <Link
                  href={articleUrl(a)}
                  className="block truncate text-sm font-semibold text-charcoal transition-colors hover:text-brand"
                >
                  {a.title}
                </Link>
                <p className="mt-0.5 text-xs text-dim">
                  {a.category} · {a.readMinutes} min read
                </p>
              </div>
              <span className="shrink-0 text-sm tabular-nums text-charcoal">
                {formatNumber(articleViews.get(articleUrl(a)) ?? 0)}
                <span className="ml-1.5 text-xs text-dim">views</span>
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

/** Turn a raw event name into something a client reads without a glossary. */
function labelForEvent(name: string): string {
  switch (name) {
    case "quote_request":
      return "Quote requests (confirmed)";
    case "quote_request_unconfirmed":
      return "Quote requests (unconfirmed)";
    case "phone_call_click":
      return "Phone call clicks";
    case "whatsapp_click":
      return "WhatsApp clicks";
    case "email_click":
      return "Email clicks";
    case "booking_cta_click":
      return "Booking button clicks";
    default:
      return name.replace(/_/g, " ");
  }
}
