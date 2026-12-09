import type { Metadata } from "next";
import Link from "next/link";
import { ALL_ARTICLES, articleUrl } from "@/lib/articles";
import { SITE } from "@/lib/site";
import { readableDate } from "@/lib/ga4";
import { getAdminStats } from "@/lib/admin-stats";
import { formatNumber } from "@/lib/admin-format";
import { articleWordCount } from "@/lib/admin-articles";
import { EmptyState, Notice, Panel } from "@/components/admin/ui";
import RefreshButton from "@/components/admin/RefreshButton";

export const metadata: Metadata = {
  title: "Articles",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  const stats = await getAdminStats(28);
  const viewsByPath = new Map(stats.articlePages.map((a) => [a.path, a]));
  const totalViews = stats.articlePages.reduce((sum, a) => sum + a.views, 0);
  // Never show a confident "0 views" when the figures simply could not be fetched —
  // a zero and an outage look identical to a client and only one of them is honest.
  const viewsUnavailable =
    !stats.connected || stats.errors.includes("article pages");

  const rows = ALL_ARTICLES.map((article) => {
    const path = articleUrl(article);
    return {
      article,
      path,
      live: `${SITE.url}${path}`,
      views: viewsByPath.get(path)?.views ?? 0,
      words: articleWordCount(article),
    };
  });

  const maxViews = Math.max(1, ...rows.map((r) => r.views));
  const top = [...rows].sort((a, b) => b.views - a.views)[0];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold leading-tight tracking-[-0.01em] text-charcoal">
            Articles
          </h1>
          <p className="mt-1 text-sm text-dim">
            Everything published on rstlcentre.co.za, newest first.
          </p>
        </div>
        <RefreshButton />
      </div>

      {viewsUnavailable && (
        <Notice tone="warn" title="Article views are unavailable right now">
          The view counts come from Google Analytics, which did not respond. The list of
          published articles is complete; the view figures will reappear on refresh.
        </Notice>
      )}

      {/* Summary strip — one container, divided columns. */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
        <div className="bg-paper px-5 py-4">
          <p className="text-xs leading-none text-dim">Articles published</p>
          <p className="mt-2.5 text-2xl font-medium tabular-nums leading-none text-charcoal">
            {ALL_ARTICLES.length}
          </p>
        </div>
        <div className="bg-paper px-5 py-4">
          <p className="text-xs leading-none text-dim">Article views</p>
          <p className="mt-2.5 text-2xl font-medium tabular-nums leading-none text-charcoal">
            {viewsUnavailable ? (
              <span className="text-dim">—</span>
            ) : (
              <>
                {formatNumber(totalViews)}
                <span className="ml-1.5 text-sm font-normal text-dim">last 28 days</span>
              </>
            )}
          </p>
        </div>
        <div className="bg-paper px-5 py-4">
          <p className="text-xs leading-none text-dim">Most read</p>
          {viewsUnavailable ? (
            <p className="mt-2 text-sm leading-snug text-dim">—</p>
          ) : top ? (
            <>
              <p className="mt-2 truncate text-sm font-semibold leading-snug text-charcoal" title={top.article.title}>
                <Link href={articleUrl(top.article)} className="transition-colors hover:text-brand">
                  {top.article.title}
                </Link>
              </p>
              <p className="mt-1 text-xs text-dim">{formatNumber(top.views)} views</p>
            </>
          ) : (
            <p className="mt-2 text-sm text-dim">—</p>
          )}
        </div>
      </div>

      <Panel title="Published articles" meta={`${ALL_ARTICLES.length} live`}>
        {rows.length === 0 ? (
          <EmptyState>No articles have been published yet.</EmptyState>
        ) : (
          <ul className="divide-y divide-rule">
            {rows.map(({ article, live, views, words }) => (
              <li key={article.slug} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-[22px] items-center rounded-full bg-pos/10 px-2 text-[11px] font-medium text-pos">
                      Published
                    </span>
                    <span className="text-xs text-dim">{article.category}</span>
                    <span aria-hidden className="text-xs text-line">·</span>
                    <span className="text-xs text-dim">{readableDate(article.date)}</span>
                  </div>
                  <h3 className="mt-1.5 truncate text-[15px] font-semibold text-charcoal" title={article.title}>
                    {article.title}
                  </h3>
                  <p className="mt-1 text-xs text-dim">
                    {formatNumber(words)} words · {article.readMinutes} min read ·{" "}
                    <span className="font-mono text-[11px]">{article.slug}</span>
                  </p>
                </div>

                <div className="w-24 shrink-0 pt-0.5">
                  <p className="text-right text-lg tabular-nums leading-none text-charcoal">
                    {viewsUnavailable ? <span className="text-dim">—</span> : formatNumber(views)}
                  </p>
                  <div className="mt-2 h-[3px] w-full rounded-sm bg-rule">
                    {!viewsUnavailable && (
                      <div
                        className="h-full rounded-sm bg-sand"
                        style={{ width: `${Math.max(views > 0 ? 2 : 0, (views / maxViews) * 100)}%` }}
                      />
                    )}
                  </div>
                  <p className="mt-1 text-right text-[11px] text-dim">views</p>
                </div>

                <a
                  href={live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open “${article.title}” on the live site`}
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line text-dim transition-colors hover:border-charcoal/30 hover:text-charcoal"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M14 4h6v6M20 4l-8.5 8.5M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <p className="text-xs text-dim">
        Views come from Google Analytics for the last 28 days and count the article pages
        themselves.{" "}
        <Link href="/admin" className="underline decoration-line underline-offset-2 transition-colors hover:text-charcoal">
          Back to overview
        </Link>
      </p>
    </div>
  );
}
