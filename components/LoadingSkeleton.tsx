export function LoadingSkeleton() {
  return (
    <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse rounded-xl border border-line bg-surface-card p-5"
        >
          <div className="h-3 w-16 rounded bg-line" />
          <div className="mt-4 h-8 w-28 rounded bg-line" />
          <div className="mt-3 h-3 w-20 rounded bg-line" />
        </div>
      ))}
    </div>
  );
}
