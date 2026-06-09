const LINE_WIDTHS = ["100%", "95%", "100%", "88%", "92%", "60%"];

export function ResponseSkeleton() {
  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex gap-3 overflow-x-auto pb-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={`citation-skeleton-${index}`}
            className="h-[72px] w-[200px] shrink-0 animate-pulse rounded-xl bg-slate-100"
            style={{ animationDelay: `${index * 0.1}s` }}
          />
        ))}
      </div>

      <div
        className="my-6 h-px animate-pulse bg-slate-100"
        style={{ animationDelay: "0.3s" }}
      />

      <div>
        {LINE_WIDTHS.map((width, index) => (
          <div
            key={`line-skeleton-${index}`}
            className="mb-3 h-4 animate-pulse rounded bg-slate-100"
            style={{ width, animationDelay: `${index * 0.1}s` }}
          />
        ))}
      </div>
    </div>
  );
}
