
export default function SkeletonLoader({
  variant = "notes-grid",
  count = 12,
}) {
  if (variant === "notes-grid") {
    return (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="flex h-52 flex-col justify-between gap-4 rounded-xl border border-border bg-card p-4 sm:p-5"
          >
            <div className="space-y-3">
              <div className="skeleton-shimmer h-5 w-3/4 rounded-md bg-muted" />
              <div className="skeleton-shimmer h-3 w-full rounded-md bg-muted" />
              <div className="skeleton-shimmer h-3 w-5/6 rounded-md bg-muted" />
              <div className="skeleton-shimmer h-3 w-2/3 rounded-md bg-muted" />
            </div>

            <div className="flex items-center justify-between border-t border-border pt-3">
              <div className="skeleton-shimmer h-3 w-24 rounded-md bg-muted" />
              <div className="skeleton-shimmer h-5 w-12 rounded-md bg-muted" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-4"
          >
            <div className="skeleton-shimmer h-10 w-10 shrink-0 rounded-lg bg-muted" />

            <div className="flex-1 space-y-2">
              <div className="skeleton-shimmer h-4 w-1/2 rounded-md bg-muted" />
              <div className="skeleton-shimmer h-3 w-3/4 rounded-md bg-muted" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return null;
}
