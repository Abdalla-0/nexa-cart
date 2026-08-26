import { Skeleton } from "@/components/ui/skeleton";

export function DataTableSkeleton({ pageSize = 10 }: { pageSize?: number }) {
  return (
    <div className="space-y-4 w-full animate-pulse">
      {/* search and sort*/}
      <div className="grid md:grid-cols-3 items-center gap-4 py-4">
        <Skeleton className="h-10 w-full rounded-full md:col-span-2" />
        <Skeleton className="h-10 w-full rounded-full" />
      </div>

      {/* table */}
      <div className="rounded-md border border-muted">
        <div className="h-12 border-b border-muted bg-muted/20 px-4 flex items-center gap-4">
          <Skeleton className="h-4 w-full max-w-37.5" />
          <Skeleton className="h-4 w-full max-w-25" />
          <Skeleton className="h-4 w-full max-w-30" />
        </div>
        <div className="p-4 space-y-4">
          {Array.from({ length: pageSize }).map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton className="h-6 flex-1" />
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
