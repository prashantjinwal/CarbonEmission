export function CardSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-shimmer rounded-xl border border-green-100 bg-white p-6 shadow-sm ${className}`}
    >
      <div className="mb-4 h-4 w-1/3 rounded bg-slate-200/80" />
      <div className="mb-2 h-8 w-2/3 rounded bg-slate-200/80" />
      <div className="h-24 rounded-lg bg-slate-200/60" />
    </div>
  )
}
