import type { Metadata } from "next";
import { listLeads, courseLabel, summariseLeads } from "@/lib/leads-store";
import { formatNumber, formatStamp } from "@/lib/admin-format";
import { EmptyState, Notice, Panel } from "@/components/admin/ui";
import RefreshButton from "@/components/admin/RefreshButton";

export const metadata: Metadata = {
  title: "Leads",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

/**
 * Stored enquiries, straight from the lead store. These are the real records written when
 * someone submits the quote form or the booking modal — different from the "enquiries"
 * figure on the Overview, which counts GA4 lead *events* (clicks), not submissions.
 */
export default async function AdminLeadsPage() {
  const result = await listLeads();
  const leads = result.ok ? result.leads : [];
  const { total, last30, topCourse } = summariseLeads(leads);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold leading-tight tracking-[-0.01em] text-charcoal">
            Leads
          </h1>
          <p className="mt-1 text-sm text-dim">
            Enquiries submitted through the website, newest first.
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
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
          <div className="bg-paper px-5 py-4">
            <p className="text-xs leading-none text-dim">Total leads</p>
            <p className="mt-2.5 text-2xl font-medium tabular-nums leading-none text-charcoal">
              {formatNumber(total)}
            </p>
          </div>
          <div className="bg-paper px-5 py-4">
            <p className="text-xs leading-none text-dim">Last 30 days</p>
            <p className="mt-2.5 text-2xl font-medium tabular-nums leading-none text-charcoal">
              {formatNumber(last30)}
            </p>
          </div>
          <div className="bg-paper px-5 py-4">
            <p className="text-xs leading-none text-dim">Most requested course</p>
            {topCourse ? (
              <>
                <p className="mt-2 truncate text-sm font-semibold leading-snug text-charcoal" title={topCourse[0]}>
                  {topCourse[0]}
                </p>
                <p className="mt-1 text-xs text-dim">{formatNumber(topCourse[1])} requests</p>
              </>
            ) : (
              <p className="mt-2 text-sm text-dim">—</p>
            )}
          </div>
        </div>
      )}

      <Panel title="Enquiries" meta={result.ok ? `${leads.length} stored` : undefined}>
        {!result.ok ? (
          <EmptyState>Leads are unavailable right now.</EmptyState>
        ) : leads.length === 0 ? (
          <EmptyState>
            No enquiries yet. They appear here the moment a quote form or booking is submitted.
          </EmptyState>
        ) : (
          <ul className="divide-y divide-rule">
            {leads.map((lead) => {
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

                      {courses && (
                        <p className="mt-1.5 text-xs text-dim">{courses}</p>
                      )}
                      {meta && <p className="mt-1 text-xs text-dim">{meta}</p>}
                      {lead.message && (
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-charcoal/70">
                          {lead.message}
                        </p>
                      )}
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-xs tabular-nums text-dim">
                        {formatStamp(lead.created_at)}
                      </p>
                      <span className="mt-1.5 inline-flex h-[22px] items-center rounded-full bg-cream px-2 text-[11px] font-medium text-dim">
                        {lead.source === "contact_form" ? "Contact form" : "Booking"}
                      </span>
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
