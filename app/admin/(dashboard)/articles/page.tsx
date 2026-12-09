import type { Metadata } from "next";
import Link from "next/link";
import { ALL_ARTICLES, articleUrl } from "@/lib/articles";
import { SITE } from "@/lib/site";
import { readableDate } from "@/lib/ga4";
import { getAdminStats } from "@/lib/admin-stats";
import { formatNumber } from "@/lib/admin-format";
import { articleWordCount } from "@/lib/admin-articles";
import { EmptyState, Panel } from "@/components/admin/ui";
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

  const top = [...rows].sort((a, b) => b.views - a.views)[0];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold leading-tight text-charcoal">Articles</h1>
          <p className="mt-1 text-sm text-dim">
            Everything published on rstlcentre.co.za, newest first.
          </p>
        </div>
        <RefreshButton />
      </div>

      {/* Summary strip — one container, divided columns. */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
        <div className="bg-paper px-5 py-4">
          <p className="text-xs text-dim">Articles published</p>
          <p className="mt-2 text-2xl font-medium tabular-nums text-charcoal">
            {ALL_ARTICLES.length}
          </p>
        </div>
        <div className="bg-paper px-5 py-4">
          <p className="text-xs text-dim">Article views</p>
          <p className="mt-2 text-2xl font-medium tabular-nums text-charcoal">
            {formatNumber(totalViews)}
            <span className="ml-1.5 text-sm font-normal text-dim">last 28 days</span>
          </p>
        </div>
        <div className="bg-paper px-5 py-4">
          <p className="text-xs text-dim">Most read</p>
          <p className="mt-2 truncate text-sm font-semibold text-charcoal" title={top?.article.title}>
            {top ? top.article.title : "—"}
          </p>
          <p className="mt-0.5 text-xs text-dim">
            {top ? `${formatNumber(top.views)} views` : ""}
          </p>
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
                    <span aria-hidden className="text-xs text-line">
                      ·
                    </span>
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

                <div className="w-16 shrink-0 text-right">
                  <p className="text-lg tabular-nums leading-none text-charcoal">
                    {formatNumber(views)}
                  </p>
                  <p className="mt-1 text-[11px] text-dim">views</p>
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
        <Link href="/admin" className="underline decoration-line underline-offset-2 hover:text-charcoal">
          Back to overview
        </Link>
      </p>
    </div>
  );
}
