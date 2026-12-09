import { Skeleton } from "@/components/admin/ui";

/** Overview loading state: the final layout, values as flat grey bars (no shimmer). */
export default function Loading() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-live="polite">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Skeleton className="h-7 w-36" />
          <Skeleton className="mt-2.5 h-4 w-72" />
        </div>
        <Skeleton className="h-8 w-60" />
      </div>

      <div className="flex flex-wrap gap-px overflow-hidden rounded-lg border border-line bg-line">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="min-w-[150px] flex-1 basis-[180px] bg-paper px-5 py-4">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="mt-3 h-7 w-16" />
            <Skeleton className="mt-3 h-3 w-24" />
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-lg border border-line bg-paper p-5 lg:col-span-8">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="mt-5 h-[200px] w-full" />
        </div>
        <div className="rounded-lg border border-line bg-paper p-5 lg:col-span-4">
          <Skeleton className="h-4 w-40" />
          <div className="mt-5 flex flex-col gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-lg border border-line bg-paper p-5 lg:col-span-7">
          <Skeleton className="h-4 w-32" />
          <div className="mt-5 flex flex-col gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-line bg-paper p-5 lg:col-span-5">
          <Skeleton className="h-4 w-40" />
          <div className="mt-5 flex flex-col gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
