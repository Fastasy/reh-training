/**
 * Presentational primitives for the admin screens.
 *
 * Pure and server-safe (no hooks, no "use client"): every prop is serialisable, so both
 * server components (the Overview and Articles pages) and client components can use them.
 *
 * These follow the app-screen discipline: panels are a 1px hairline on a flat surface
 * with no shadow, the KPI figures sit in one container split by dividers rather than as
 * icon tiles, numbers are right-aligned and tabular, and colour is reserved for data and
 * status rather than chrome.
 */

import { formatNumber, type DeltaTone } from "@/lib/admin-format";

export function Panel({
  title,
  meta,
  action,
  className,
  bodyClassName,
  children,
}: {
  title?: string;
  meta?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`min-w-0 rounded-lg border border-line bg-paper ${className ?? ""}`}
    >
      {(title || meta || action) && (
        <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-rule px-5 py-3.5">
          {title && (
            <h2 className="text-base font-semibold leading-snug text-charcoal">{title}</h2>
          )}
          {(meta || action) && (
            <div className="flex items-center gap-3">
              {meta && <span className="text-xs text-dim">{meta}</span>}
              {action}
            </div>
          )}
        </header>
      )}
      <div className={`px-5 py-4 ${bodyClassName ?? ""}`}>{children}</div>
    </section>
  );
}

export function DeltaText({ tone, text, baseline }: { tone: DeltaTone; text: string; baseline: string }) {
  const colour =
    tone === "up" ? "text-pos" : tone === "down" ? "text-neg" : "text-dim";
  return (
    <p className="mt-1.5 text-xs leading-tight text-dim">
      {tone === "none" ? (
        <span className="tabular-nums">{text}</span>
      ) : (
        <span className={`font-semibold tabular-nums ${colour}`}>{text}</span>
      )}{" "}
      vs {baseline}
    </p>
  );
}

export type StatItem = {
  label: string;
  value: string;
  suffix?: string;
  delta?: { tone: DeltaTone; text: string };
  baseline: string;
  /** Marked when this figure is the one that matters most on the screen. */
  lead?: boolean;
};

/** A KPI strip: one container split by 1px dividers (never icon tiles).
 *  Flex (not grid) so a final row with fewer items stretches to fill rather than
 *  leaving an orphan cell, at any column count and any breakpoint. */
export function StatStrip({ items }: { items: StatItem[] }) {
  return (
    <div className="flex flex-wrap gap-px overflow-hidden rounded-lg border border-line bg-line">
      {items.map((item) => (
        <div key={item.label} className="min-w-[150px] flex-1 basis-[180px] bg-paper px-5 py-4">
          <p className="text-xs leading-none text-dim">{item.label}</p>
          <p
            className={`mt-2 font-medium tabular-nums leading-none tracking-[-0.01em] ${
              item.lead ? "text-[28px] text-charcoal" : "text-2xl text-charcoal"
            }`}
          >
            {item.value}
            {item.suffix && (
              <span className="ml-1 text-sm font-normal text-dim">{item.suffix}</span>
            )}
          </p>
          {item.delta ? (
            <DeltaText tone={item.delta.tone} text={item.delta.text} baseline={item.baseline} />
          ) : (
            <p className="mt-1.5 text-xs text-dim">&nbsp;</p>
          )}
        </div>
      ))}
    </div>
  );
}

/** A ranked list: label, right-aligned figure, and a thin proportional bar under it. */
export function BarList({
  items,
}: {
  items: { label: string; value: number; note?: string; highlight?: boolean; href?: string }[];
}) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <ul className="divide-y divide-rule">
      {items.map((item) => (
        <li key={item.label} className="py-3 first:pt-0 last:pb-0">
          <div className="flex items-baseline justify-between gap-4">
            <span
              className={`min-w-0 flex-1 truncate text-sm ${
                item.highlight ? "font-semibold text-charcoal" : "text-charcoal/85"
              }`}
              title={item.label}
            >
              {item.label}
            </span>
            <span className="shrink-0 text-sm tabular-nums text-charcoal">
              {formatNumber(item.value)}
              {item.note && <span className="ml-1.5 text-xs text-dim">{item.note}</span>}
            </span>
          </div>
          <div className="mt-2 h-[3px] w-full rounded-sm bg-rule">
            <div
              className="h-full rounded-sm bg-sand"
              style={{ width: `${Math.max(item.value > 0 ? 2 : 0, (item.value / max) * 100)}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-[96px] place-items-center rounded-md border border-dashed border-line px-4 py-6 text-center text-sm text-dim">
      {children}
    </div>
  );
}
