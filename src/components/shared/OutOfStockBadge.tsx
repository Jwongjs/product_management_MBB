/**
 * The visible half of the removable-at-zero rule. I named the state ("out of
 * stock") rather than the consequence ("removable"), because the state is what
 * the maintainer is scanning for. The Remove button appearing in the same row
 * is what tells them the consequence.
 *
 * Shared, so both lists name the state identically and it is learned once.
 */
export default function OutOfStockBadge() {
  return (
    <span className="inline-flex flex-none items-center gap-1.5 rounded-full border border-line-strong bg-canvas px-2 py-[3px] text-[10px] font-semibold uppercase tracking-[0.06em] text-ink-700">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink-700" />
      Out of stock
    </span>
  )
}
