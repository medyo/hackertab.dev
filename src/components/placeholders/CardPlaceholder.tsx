import { Placeholder } from './Placeholder'

export const CardPlaceholder = () => {
  return (
    <div
      className="card-shell flex snap-start flex-col overflow-hidden rounded-lg border border-card-border bg-card-bg motion-reduce:[&_*]:animate-none"
      role="status"
      aria-label="Loading feed"
      aria-busy="true"
    >
      <div
        className="hidden h-14 shrink-0 items-center justify-center gap-1.5 py-3 md:flex"
        aria-hidden="true"
      >
        <span className="size-4 animate-pulse rounded bg-placeholder-bg" />
        <span className="h-4 w-28 animate-pulse rounded bg-placeholder-bg" />
      </div>
      <div className="min-h-0 flex-1 overflow-hidden" aria-hidden="true">
        {Array.from({ length: 7 }, (_, index) => (
          <Placeholder key={index} />
        ))}
      </div>
    </div>
  )
}
