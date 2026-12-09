"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

/** Password gate for the admin panel. Posts to /api/admin/login, then navigates in. */
export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next");

  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        const destination = next && next.startsWith("/admin") ? next : "/admin";
        router.replace(destination);
        router.refresh();
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setError(data.error || "Could not sign in.");
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="admin-password" className="text-sm font-medium text-charcoal">
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          name="password"
          autoComplete="current-password"
          autoFocus
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-11 rounded-md border border-line bg-paper px-3.5 text-charcoal outline-none transition-colors focus:border-charcoal/40 focus:ring-2 focus:ring-charcoal/10"
        />
      </div>

      {error && (
        <p role="alert" className="rounded-md bg-neg/10 px-3 py-2 text-sm text-neg">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy || password.length === 0}
        className="inline-flex h-11 items-center justify-center rounded-md bg-charcoal px-4 text-sm font-semibold text-cream transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-50"
      >
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
