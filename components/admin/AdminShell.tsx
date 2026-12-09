"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV = [
  {
    href: "/admin",
    label: "Overview",
    icon: <path d="M4 13h6V4H4v9Zm0 7h6v-5H4v5Zm8 0h8V11h-8v9Zm0-16v5h8V4h-8Z" />,
  },
  {
    href: "/admin/leads",
    label: "Leads",
    icon: (
      <>
        <path d="M4 6h16v12H4z" />
        <path d="M4 8l8 5 8-5" />
      </>
    ),
  },
  {
    href: "/admin/articles",
    label: "Articles",
    icon: (
      <>
        <path d="M4 5h11a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2V5Z" />
        <path d="M17 8h2a1 1 0 0 1 1 1v8a2 2 0 0 1-2 2M7 9h6M7 13h6" />
      </>
    ),
  },
];

/**
 * The admin application shell — its own chrome, separate from the marketing site.
 *
 * Sidebar sits on the page ground (never a dark or saturated bar), the active item is a
 * neutral pill with an unchanged label, and the product's mark and scope sit at the top
 * so the screen names itself. On a phone the sidebar folds into a top bar and a
 * full-screen sheet.
 */
export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  async function signOut() {
    setSigningOut(true);
    try {
      await fetch("/api/admin/login", { method: "DELETE" });
    } finally {
      router.replace("/admin/login");
    }
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link
        href="/admin"
        className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-charcoal/[0.04]"
        onClick={() => setOpen(false)}
      >
        <span className="inline-flex shrink-0 items-center rounded-lg bg-white px-2 py-1.5 ring-1 ring-line">
          <Image
            src="/images/rstl-logo.png"
            alt="RSTL Centre"
            width={1048}
            height={605}
            sizes="60px"
            className="h-8 w-auto"
            priority
          />
        </span>
      </Link>

      <div className="px-2.5 pb-3 pt-3">
        <p className="text-sm font-semibold leading-tight text-charcoal">Website admin</p>
        <p className="mt-0.5 text-xs text-dim">rstlcentre.co.za</p>
      </div>

      <nav className="flex flex-col gap-0.5 border-t border-rule pt-3" aria-label="Admin">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={`flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm transition-colors ${
              isActive(item.href)
                ? "bg-charcoal/[0.07] font-semibold text-charcoal"
                : "text-dim hover:bg-charcoal/[0.04] hover:text-charcoal"
            }`}
          >
            <svg
              className="h-4 w-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              {item.icon}
            </svg>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-0.5 border-t border-line pt-3">
        <a
          href="https://www.rstlcentre.co.za"
          target="_blank"
          rel="noreferrer"
          className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm text-dim transition-colors hover:bg-charcoal/[0.04] hover:text-charcoal"
        >
          <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M14 4h6v6M20 4l-8.5 8.5M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
          </svg>
          View live site
        </a>
        <button
          type="button"
          onClick={signOut}
          disabled={signingOut}
          className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-left text-sm text-dim transition-colors hover:bg-charcoal/[0.04] hover:text-charcoal disabled:opacity-60"
        >
          <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M15 17l5-5-5-5M20 12H9M12 20H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h6" />
          </svg>
          {signingOut ? "Signing out…" : "Sign out"}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* RSTL's own motif as the one element only this product has. */}
      <div className="hazard-stripes h-1 w-full shrink-0" aria-hidden />

      <div className="flex min-h-0 flex-1">
        {/* Desktop sidebar */}
        <aside className="hidden w-[236px] shrink-0 border-r border-line px-3 py-6 lg:block">
          {sidebar}
        </aside>

        {/* Mobile sheet */}
        <div
          className={`fixed inset-0 z-40 lg:hidden ${open ? "" : "pointer-events-none"}`}
          aria-hidden={!open}
        >
          <div
            className={`absolute inset-0 bg-ink/30 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`}
            onClick={() => setOpen(false)}
          />
          <div
            className={`absolute left-0 top-0 h-full w-[280px] border-r border-line bg-cream px-3 py-6 shadow-xl transition-transform duration-200 ${
              open ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            {sidebar}
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile top bar */}
          <div className="flex items-center gap-3 border-b border-line px-4 py-2.5 lg:hidden">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-charcoal transition-colors hover:bg-charcoal/[0.04]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
            <span className="text-sm font-semibold text-charcoal">RSTL Website admin</span>
          </div>

          <div className="mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
