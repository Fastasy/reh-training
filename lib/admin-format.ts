/** Small formatting helpers shared by the admin screens. */

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** 1234 → "1 234" (thin-space style grouping reads better beside ZAR figures). */
export function formatNumber(value: number): string {
  return value.toLocaleString("en-ZA", { useGrouping: true }).replace(/,/g, " ");
}

/** Seconds → "4 m 29 s" / "38 s". */
export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0 s";
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  if (m === 0) return `${s} s`;
  return `${m} m ${s} s`;
}

/** 0.6395 → "64%" (whole percent — a training site dashboard does not need decimals). */
export function formatPercent(ratio: number): string {
  return `${Math.round(ratio * 100)}%`;
}

/** ISO "20261120" (GA4's date format) → "20 Nov". */
export function formatGa4Date(value: string): string {
  if (!/^\d{8}$/.test(value)) return value;
  const y = Number(value.slice(0, 4));
  const m = Number(value.slice(4, 6));
  const d = Number(value.slice(6, 8));
  void y;
  return `${d} ${MONTHS[m - 1]}`;
}

/** ISO timestamp → "12 Nov, 14:09". */
export function formatStamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  // Render in SAST so the client reads their own clock, not the server's UTC.
  const sast = new Date(date.getTime() + 2 * 60 * 60 * 1000);
  const day = sast.getUTCDate();
  const month = MONTHS[sast.getUTCMonth()];
  const hh = String(sast.getUTCHours()).padStart(2, "0");
  const mm = String(sast.getUTCMinutes()).padStart(2, "0");
  return `${day} ${month}, ${hh}:${mm}`;
}

export type DeltaTone = "up" | "down" | "flat" | "none";

/** A delta's shown direction and whether the "up" direction is good for this metric. */
export function describeDelta(
  change: number | null,
  goodDirection: "up" | "down" = "up",
): { tone: DeltaTone; text: string } {
  if (change === null) return { tone: "none", text: "—" };
  if (change === 0) return { tone: "flat", text: "no change" };
  const rising = change > 0;
  const good = goodDirection === "up" ? rising : !rising;
  return {
    tone: good ? "up" : "down",
    text: `${rising ? "+" : "−"}${formatNumber(Math.abs(change))}`,
  };
}
