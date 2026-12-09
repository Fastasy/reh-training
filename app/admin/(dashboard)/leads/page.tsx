import type { Metadata } from "next";
import Link from "next/link";
import {
  listLeads,
  courseLabel,
  summariseLeads,
  readLeadStates,
  LEAD_STATUSES,
  LEAD_STATUS_LABEL,
  type LeadStatus,
} from "@/lib/leads-store";
import { formatNumber, formatStamp } from "@/lib/admin-format";
import { EmptyState, Notice, Panel } from "@/components/admin/ui";
import LeadStatusControl from "@/components/admin/LeadStatusControl";
import RefreshButton from "@/components/admin/RefreshButton";

export const metadata: Metadata = {
  title: "Leads",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

/** Next.js page files may only export the reserved names, so this stays local. */
function statusOf(value: unknown): LeadStatus {
  return (LEAD_STATUSES as readonly string[]).includes(value as string)
    ? (value as LeadStatus)
    : "new";
}

/**
 * The lead list as a small CRM: each enquiry carries a status the client sets (New →
 * Contacted → Won/Lost) so he can see at a glance who still needs a call. The status is an
 * overlay stored separately from the immutable lead record.
 *
 * These are submitted enquiries, not the GA4 lead *event* count on the Overview.
 */
export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const params = await searchParams;
  const filter = params.status && (LEAD_STATUSES as readonly string[]).includes(params.status)
    ? (params.status as LeadStatus)
    : null;

  const result = await listLeads();
  const leads = result.ok ? result.leads : [];
  const states = await readLeadStates();

  const withStatus = leads.map((lead) => ({
    lead,
    status: statusOf(states[lead.id]?.status),
  }));

  const counts: Record<LeadStatus, number> = { new: 0, contacted: 0, won: 0, lost: 0 };
  for (const row of withStatus) counts[row.status] += 1;

  const visible = filter ? withStatus.filter((r) => r.status === filter) : withStatus;
  const { last30 } = summariseLeads(leads);

  const TABS: { key: LeadStatus | "all"; label: string; count: number }[] = [
    { key: "all", label: "All", count: withStatus.length },
    ...LEAD_STATUSES.map((s) => ({ key: s, label: LEAD_STATUS_LABEL[s], count: counts[s] })),
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold leading-tight tracking-[-0.01em] text-charcoal">
            Leads
          </h1>
          <p className="mt-1 text-sm text-dim">
            Enquiries submitted through the website, newest first. Set a status to track who
            still needs a reply.
          </p>
        </div>
        <RefreshButton />
      </div>

      {!result.ok && (
        <Notice tone="warn" title="Leads could not be loaded">
          {result.error} The stored enquiries are safe — this is a read failure, not data
          loss. Try refreshing in a moment.
        </Notice>
      )}

      {result.ok && (
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-paper px-5 py-4">
            <p className="text-xs leading-none text-dim">Total leads</p>
            <p className="mt-2.5 text-2xl font-medium tabular-nums leading-none text-charcoal">
              {formatNumber(withStatus.length)}
            </p>
            <p className="mt-1.5 text-xs text-dim">
              {formatNumber(last30)} added in the last 30 days
            </p>
          </div>
          <div className="bg-paper px-5 py-4">
            <p className="text-xs leading-none text-dim">Still new</p>
            <p className="mt-2.5 text-2xl font-medium tabular-nums leading-none text-charcoal">
              {formatNumber(counts.new)}
            </p>
            <p className="mt-1.5 text-xs text-dim">no reply sent yet</p>
          </div>
          <div className="bg-paper px-5 py-4">
            <p className="text-xs leading-none text-dim">Contacted</p>
            <p className="mt-2.5 text-2xl font-medium tabular-nums leading-none text-charcoal">
              {formatNumber(counts.contacted)}
            </p>
            <p className="mt-1.5 text-xs text-dim">awaiting their decision</p>
          </div>
          <div className="bg-paper px-5 py-4">
            <p className="text-xs leading-none text-dim">Won</p>
            <p className="mt-2.5 text-2xl font-medium tabular-nums leading-none text-charcoal">
              {formatNumber(counts.won)}
            </p>
            <p className="mt-1.5 text-xs text-dim">booked or closed</p>
          </div>
        </div>
      )}

      {/* Status filter — underline tabs on a rule, per the app-screen pattern. */}
      {result.ok && (
        <div className="flex flex-wrap gap-5 border-b border-line">
          {TABS.map((tab) => {
            const active = tab.key === "all" ? !filter : filter === tab.key;
            const href = tab.key === "all" ? "/admin/leads" : `/admin/leads?status=${tab.key}`;
            return (
              <Link
                key={tab.key}
                href={href}
                aria-current={active ? "true" : undefined}
                className={`relative -mb-px flex items-baseline gap-1.5 pb-2.5 text-sm transition-colors ${
                  active ? "font-semibold text-charcoal" : "text-dim hover:text-charcoal"
                }`}
              >
                {tab.label}
                <span className="text-xs tabular-nums text-dim">{tab.count}</span>
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-charcoal" aria-hidden />
                )}
              </Link>
            );
          })}
        </div>
      )}

      <Panel
        title={filter ? `${LEAD_STATUS_LABEL[filter]} enquiries` : "Enquiries"}
        meta={result.ok ? `${visible.length} shown` : undefined}
      >
        {!result.ok ? (
          <EmptyState>Leads are unavailable right now.</EmptyState>
        ) : visible.length === 0 ? (
          <EmptyState>
            {filter
              ? `No ${LEAD_STATUS_LABEL[filter].toLowerCase()} leads.`
              : "No enquiries yet. They appear here the moment a quote form or booking is submitted."}
          </EmptyState>
        ) : (
          <ul className="divide-y divide-rule">
            {visible.map(({ lead, status }) => {
              const courses = courseLabel(lead.courses);
              const meta = [
                lead.company_location,
                lead.training_location && `training at ${lead.training_location}`,
                lead.timeline,
              ]
                .filter(Boolean)
                .join(" · ");

              return (
                <li key={lead.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold leading-snug text-charcoal">
                        {lead.contact_name}
                        {lead.company && (
                          <span className="font-normal text-dim"> · {lead.company}</span>
                        )}
                      </p>

                      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                        <a
                          href={`tel:${lead.phone.replace(/\s/g, "")}`}
                          className="text-charcoal underline decoration-line underline-offset-2 transition-colors hover:decoration-charcoal"
                        >
                          {lead.phone}
                        </a>
                        {lead.email && (
                          <>
                            <span aria-hidden className="text-line">·</span>
                            <a
                              href={`mailto:${lead.email}`}
                              className="text-charcoal underline decoration-line underline-offset-2 transition-colors hover:decoration-charcoal"
                            >
                              {lead.email}
                            </a>
                          </>
                        )}
                      </p>

                      {courses && <p className="mt-1.5 text-xs text-dim">{courses}</p>}
                      <p className="mt-1 text-xs text-dim">
                        {meta && <>{meta} · </>}
                        via {lead.source === "contact_form" ? "contact form" : "booking"}
                      </p>
                      {lead.message && (
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-charcoal/70">
                          {lead.message}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <p className="text-xs tabular-nums text-dim">
                        {formatStamp(lead.created_at)}
                      </p>
                      <LeadStatusControl id={lead.id} status={status} name={lead.contact_name} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>

      <p className="text-xs leading-relaxed text-dim">
        These records contain personal information (names, phone numbers, email addresses) and
        are private to this admin panel. Do not share access or the password. Keep them only
        as long as needed to quote and follow up.
      </p>
    </div>
  );
}
