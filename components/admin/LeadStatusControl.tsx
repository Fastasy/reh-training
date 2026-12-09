"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

const OPTIONS = ["new", "contacted", "won", "lost"] as const;

const LABEL: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  won: "Won",
  lost: "Lost",
};

/** A pale tint with dark ink of the same hue — status colour, not chrome. */
const TONE: Record<string, string> = {
  new: "border-line bg-cream text-dim",
  contacted: "border-sand/25 bg-sand/10 text-sand",
  won: "border-pos/25 bg-pos/10 text-pos",
  lost: "border-neg/25 bg-neg/10 text-neg",
};

/**
 * Set a lead's status from the list. Optimistic: the choice shows immediately, reverts if
 * the write fails, and a failed save says so rather than leaving a lie on screen.
 */
export default function LeadStatusControl({
  id,
  status,
  name,
}: {
  id: string;
  status: string;
  name: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [failed, setFailed] = useState(false);
  const [, startTransition] = useTransition();

  async function change(next: string) {
    const previous = value;
    setValue(next);
    setFailed(false);
    try {
      const res = await fetch("/api/admin/leads/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: next }),
      });
      if (!res.ok) throw new Error("save failed");
      // Refresh so the filter counts and summary reflect the new status.
      startTransition(() => router.refresh());
    } catch {
      setValue(previous);
      setFailed(true);
    }
  }

  return (
    <span className="flex flex-col items-end gap-1">
      <span className="relative inline-flex">
        <select
          value={value}
          onChange={(e) => change(e.target.value)}
          aria-label={`Status for ${name}`}
          className={`h-7 cursor-pointer appearance-none rounded-full border pl-2.5 pr-7 text-[11px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-charcoal/15 ${
            TONE[value] ?? TONE.new
          }`}
        >
          {OPTIONS.map((o) => (
            <option key={o} value={o}>
              {LABEL[o]}
            </option>
          ))}
        </select>
        <svg
          className="pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 opacity-60"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
      {failed && <span className="text-[11px] text-neg">Not saved — try again</span>}
    </span>
  );
}
