"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

/** Re-fetch the server-rendered admin data without a full page reload. */
export default function RefreshButton() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      onClick={() => startTransition(() => router.refresh())}
      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-paper px-3 text-xs font-medium text-charcoal transition-colors hover:bg-cream disabled:opacity-60"
      disabled={pending}
    >
      <svg
        className={`h-3.5 w-3.5 ${pending ? "animate-spin" : ""}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden
      >
        <path d="M21 12a9 9 0 1 1-2.64-6.36" />
        <path d="M21 3v6h-6" />
      </svg>
      {pending ? "Refreshing" : "Refresh"}
    </button>
  );
}
