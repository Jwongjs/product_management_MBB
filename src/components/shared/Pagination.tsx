import { focusRing } from '../../lib/styles'

type Props = {
  page: number
  totalPages: number
  onChange: (page: number) => void
  /** Names the nav landmark, since a page can hold more than one of these. */
  label: string
}

type Slot = number | 'gap'

/**
 * First page, last page, and a window around the current one, with gaps for
 * everything else. A list of every page number is fine at three pages and
 * wraps into a wall of buttons at thirty.
 */
function pageSlots(page: number, totalPages: number): Slot[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const slots: Slot[] = [1]
  const start = Math.max(2, page - 1)
  const end = Math.min(totalPages - 1, page + 1)

  if (start > 2) slots.push('gap')
  for (let i = start; i <= end; i++) slots.push(i)
  if (end < totalPages - 1) slots.push('gap')

  slots.push(totalPages)
  return slots
}

const stepButton =
  `grid h-7 w-7 place-items-center rounded border border-line bg-surface text-ink-700 transition-colors hover:border-line-strong hover:bg-canvas disabled:cursor-not-allowed disabled:border-line-soft disabled:text-ink-300 disabled:hover:bg-surface ${focusRing}`

export default function Pagination({ page, totalPages, onChange, label }: Props) {
  // One page is not a choice, so there is nothing to render.
  if (totalPages <= 1) return null

  return (
    <nav
      aria-label={label}
      className="flex items-center justify-center gap-1 border-t border-line-soft pt-3"
    >
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className={stepButton}
      >
        <span aria-hidden="true">‹</span>
      </button>

      {pageSlots(page, totalPages).map((slot, index) =>
        slot === 'gap' ? (
          <span
            // Gaps have no identity of their own, so the index is the only
            // stable key available, and they never reorder among themselves.
            key={`gap-${index}`}
            aria-hidden="true"
            className="px-1 text-xs text-ink-300"
          >
            …
          </span>
        ) : (
          <button
            key={slot}
            type="button"
            onClick={() => onChange(slot)}
            aria-label={`Page ${slot}`}
            aria-current={slot === page ? 'page' : undefined}
            className={`h-7 min-w-7 rounded px-1.5 text-xs tabular-nums transition-colors ${focusRing} ${
              slot === page
                ? 'bg-ink-900 font-bold text-white'
                : 'font-semibold text-ink-700 hover:bg-canvas'
            }`}
          >
            {slot}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className={stepButton}
      >
        <span aria-hidden="true">›</span>
      </button>
    </nav>
  )
}
