import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdminRequest } from "@/lib/admin-auth";
import AdminShell from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Website admin",
  robots: { index: false, follow: false },
};

/**
 * Authenticated admin area. The proxy already redirects unauthenticated requests, but
 * the session is re-verified here too — never rely on the proxy alone.
 */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdminRequest())) redirect("/admin/login");
  return <AdminShell>{children}</AdminShell>;
}
