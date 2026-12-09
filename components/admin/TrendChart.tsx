"use client";

import { useState } from "react";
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
 * and the tick labels (HTML, not SVG text) never distort.
 */
export default function TrendChart({
  daily,
}: {
  daily: { date: string; users: number; sessions: number; views: number }[];
}) {
  const [metric, setMetric] = useState<Metric>("users");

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
  const ticks = [top, Math.round(top * 2 / 3), Math.round(top / 3), 0];

  const n = daily.length;
  const point = (i: number, v: number) => {
    const x = n === 1 ? 50 : (i / (n - 1)) * 100;
    const y = 100 - (v / top) * 100;
    return [x, y] as const;
  };
  const linePath = daily
    .map((d, i) => {
      const [x, y] = point(i, d[metric]);
      return `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
  const areaPath = `${linePath} L100 100 L0 100 Z`;

  const [lastX, lastY] = point(n - 1, values[n - 1]);
  const labelIndexes = [0, Math.round((n - 1) / 3), Math.round((2 * (n - 1)) / 3), n - 1];
  const total = values.reduce((a, b) => a + b, 0);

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
                metric === m.id
                  ? "bg-paper text-charcoal shadow-sm"
                  : "text-dim hover:text-charcoal"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-dim">
          <span className="font-semibold tabular-nums text-charcoal">{formatNumber(total)}</span>{" "}
          in total
        </p>
      </div>

      <div className="flex gap-3">
        <div className="flex h-[200px] flex-col justify-between py-px text-right text-[11px] tabular-nums text-dim">
          {ticks.map((t, i) => (
            <span key={i}>{formatNumber(t)}</span>
          ))}
        </div>
        <div className="relative h-[200px] flex-1">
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
            <path
              d={linePath}
              fill="none"
              stroke="var(--color-sand)"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx={lastX}
              cy={lastY}
              r="3.5"
              fill="var(--color-sand)"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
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
