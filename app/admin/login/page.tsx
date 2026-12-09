import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { isAdminRequest } from "@/lib/admin-auth";
import { adminConfigured } from "@/lib/admin-session";
import { ga4CredentialMode } from "@/lib/ga4";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await isAdminRequest()) redirect("/admin");

  const configured = adminConfigured();
  const ga4 = ga4CredentialMode();

  return (
    <div className="flex min-h-svh flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm overflow-hidden rounded-xl border border-line bg-paper">
        <div className="hazard-stripes h-1.5 w-full" aria-hidden />
        <div className="px-6 py-7">
          <span className="inline-flex items-center rounded-lg bg-white px-2.5 py-2 ring-1 ring-line">
            <Image
              src="/images/rstl-logo.png"
              alt="RSTL Centre"
              width={1048}
              height={605}
              sizes="88px"
              className="h-10 w-auto"
              priority
            />
          </span>

          <h1 className="mt-5 font-display text-2xl leading-tight text-charcoal">
            Website admin
          </h1>
          <p className="mt-1.5 text-sm text-dim">
            Sign in to see what has been published and how the site is performing.
          </p>

          <div className="mt-6">
            {configured ? (
              <LoginForm />
            ) : (
              <p className="rounded-md border border-line bg-cream px-3 py-3 text-sm text-dim">
                The admin panel has not been set up on this server yet. An administrator
                needs to set the <code className="font-mono text-xs">ADMIN_PASSWORD</code>{" "}
                environment variable.
              </p>
            )}
          </div>
        </div>
      </div>

      <p className="mt-6 max-w-sm text-center text-xs text-dim">
        {ga4 === "none"
          ? "GA4 reporting is not connected on this server yet."
          : "Reporting is connected to Google Analytics 4."}
        {" · "}
        <Link href="/" className="underline decoration-line underline-offset-2 hover:text-charcoal">
          Back to the site
        </Link>
      </p>
    </div>
  );
}
