"use client";

import { useRef, useState } from "react";
import { formatGa4Date, formatNumber } from "@/lib/admin-format";

type Metric = "users" | "sessions" | "views";

const METRICS: { id: Metric; label: string }[] = [
  { id: "users", label: "Users" },
  { id: "sessions", label: "Sessions" },
  { id: "views", label: "Page views" },
];

/**
 * Daily traffic over the reporting window — one series at a time (users by default),
 * switched with a control rather than overlaying lines. Drawn as a straight 2px line on
 * a percentage coordinate system with non-scaling strokes, so it stays crisp at any width
 * and the tick labels (HTML, not SVG text) never distort. Hovering reads the value at that
 * day, which is the detail the numbers alone do not give.
 */
export default function TrendChart({
  daily,
}: {
  daily: { date: string; users: number; sessions: number; views: number }[];
}) {
  const [metric, setMetric] = useState<Metric>("users");
  const [hover, setHover] = useState<number | null>(null);
  const plotRef = useRef<HTMLDivElement | null>(null);

  if (daily.length === 0) {
    return (
      <div className="grid h-[200px] place-items-center text-sm text-dim">
        No traffic recorded in this window yet.
      </div>
    );
  }

  const values = daily.map((d) => d[metric]);
  const rawMax = Math.max(...values, 1);
  // Round the top tick up to a clean step so the axis reads 0 / n / 2n / 3n.
  const step = niceStep(rawMax / 3);
  const top = Math.max(step, Math.ceil(rawMax / step) * step);
  const ticks = [top, Math.round((top * 2) / 3), Math.round(top / 3), 0];

  const n = daily.length;
  const xAt = (i: number) => (n === 1 ? 50 : (i / (n - 1)) * 100);
  const yAt = (v: number) => 100 - (v / top) * 100;
  const linePath = daily
    .map((d, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(2)} ${yAt(d[metric]).toFixed(2)}`)
    .join(" ");
  const areaPath = `${linePath} L100 100 L0 100 Z`;

  const labelIndexes = [0, Math.round((n - 1) / 3), Math.round((2 * (n - 1)) / 3), n - 1];
  const total = values.reduce((a, b) => a + b, 0);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = plotRef.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = (e.clientX - rect.left) / rect.width;
    const idx = Math.max(0, Math.min(n - 1, Math.round(ratio * (n - 1))));
    setHover(idx);
  }

  const readout = hover !== null ? daily[hover] : null;
  const readoutPct = hover !== null ? xAt(hover) : 50;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-md bg-cream p-0.5" role="tablist" aria-label="Metric">
          {METRICS.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={metric === m.id}
              onClick={() => setMetric(m.id)}
              className={`h-7 rounded px-3 text-xs font-medium transition-colors ${
                metric === m.id ? "bg-paper text-charcoal shadow-sm" : "text-dim hover:text-charcoal"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-dim">
          {readout ? (
            <>
              <span className="font-semibold text-charcoal">{formatGa4Date(readout.date)}</span>
              {" · "}
              <span className="tabular-nums text-charcoal">
                {formatNumber(readout[metric])}
              </span>{" "}
              {METRICS.find((m) => m.id === metric)?.label.toLowerCase()}
            </>
          ) : (
            <>
              <span className="font-semibold tabular-nums text-charcoal">{formatNumber(total)}</span>{" "}
              in total
            </>
          )}
        </p>
      </div>

      <div className="flex gap-3">
        <div className="flex h-[200px] flex-col justify-between py-px text-right text-[11px] tabular-nums text-dim">
          {ticks.map((t, i) => (
            <span key={i}>{formatNumber(t)}</span>
          ))}
        </div>

        <div
          ref={plotRef}
          className="relative h-[200px] flex-1 cursor-crosshair"
          onMouseMove={onMove}
          onMouseLeave={() => setHover(null)}
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible"
            aria-hidden
          >
            {ticks.map((_, i) => {
              const y = (i / (ticks.length - 1)) * 100;
              return (
                <line
                  key={i}
                  x1="0"
                  x2="100"
                  y1={y}
                  y2={y}
                  stroke="var(--color-rule)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
            <path d={areaPath} fill="var(--color-sand)" fillOpacity="0.10" />
            {/* baseline emphasis */}
            <line
              x1="0"
              x2="100"
              y1="100"
              y2="100"
              stroke="var(--color-line)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={linePath}
              fill="none"
              stroke="var(--color-sand)"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {/* The marker is an HTML dot, not an SVG circle: the plot's viewBox is stretched
              non-uniformly to fill the width, which would squash a circle into an ellipse. */}
          {hover !== null && (
            <span
              className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 border-l border-dashed border-line"
              style={{ left: `${readoutPct}%` }}
              aria-hidden
            />
          )}
          <span
            className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sand ring-2 ring-paper"
            style={{
              left: `${hover !== null ? readoutPct : xAt(n - 1)}%`,
              top: `${yAt(hover !== null ? values[hover] : values[n - 1])}%`,
            }}
            aria-hidden
          />
        </div>
      </div>

      <div className="mt-2 flex justify-between pl-3 text-[11px] text-dim">
        {labelIndexes.map((i, idx) => (
          <span key={idx}>{formatGa4Date(daily[i].date)}</span>
        ))}
      </div>
    </div>
  );
}

function niceStep(raw: number): number {
  if (raw <= 5) return Math.max(1, Math.ceil(raw));
  const magnitude = Math.pow(10, Math.floor(Math.log10(raw)));
  const candidates = [1, 2, 2.5, 5, 10].map((c) => c * magnitude);
  return candidates.find((c) => c >= raw) ?? magnitude * 10;
}
