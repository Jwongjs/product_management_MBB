import { initialsFor, tileColors } from '../../lib/tile'
import { formatPrice } from '../../lib/formatPrice'
import { focusRing } from '../../lib/styles'
import OutOfStockBadge from '../shared/OutOfStockBadge'
import type { Product } from '../../types'

type Props = {
  product: Product
  onOpen: () => void
}

/**
 * One product in the grid. Read-only: the Products view is where the catalog
 * is browsed and every change happens on Maintenance, so the card's single job
 * is to open the detail dialog.
 */
export default function ProductCard({ product, onOpen }: Props) {
  const isOutOfStock = product.quantity === 0
  const tile = tileColors(product.name, { muted: isOutOfStock })

  return (
    // The whole card is the control, rather than a "View" button tucked in a
    // corner: the card has no other interactive content, so a target the size
    // of the card is free, and a real <button> keeps it keyboard-operable.
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className={`flex flex-col overflow-hidden rounded-card border border-line bg-surface text-left shadow-card transition-colors hover:border-line-strong ${focusRing}`}
    >
      {/* A fixed ratio is what keeps the grid from going ragged when one name
          wraps to two lines. */}
      <span
        className="flex aspect-[3/2] items-center justify-center overflow-hidden"
        style={{
          background: tile.background,
          filter: isOutOfStock ? 'grayscale(1) opacity(0.72)' : undefined,
        }}
      >
        {product.imageUrl ? (
          <img src={product.imageUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <span
            className="text-[44px] font-semibold leading-none tracking-[0.01em]"
            style={{ color: tile.color }}
          >
            {initialsFor(product.name)}
          </span>
        )}
      </span>

      <span className="flex flex-1 flex-col gap-2 p-3.5">
        <span
          className={`line-clamp-2 text-[15px] font-semibold leading-tight text-pretty ${
            isOutOfStock ? 'text-ink-500' : 'text-ink-900'
          }`}
        >
          {product.name}
        </span>

        {isOutOfStock ? (
          <OutOfStockBadge />
        ) : (
          <span className="truncate text-xs text-ink-500">{product.category}</span>
        )}

        <span className="mt-auto flex items-end justify-between gap-3 pt-1.5">
          <span className="text-sm font-semibold tabular-nums text-ink-700">
            {formatPrice(product.price)}
          </span>
          <span className="flex flex-none items-baseline gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-500">
              Qty
            </span>
            <span
              className={`text-[19px] font-semibold leading-none tabular-nums ${
                isOutOfStock ? 'text-ink-300' : 'text-ink-900'
              }`}
            >
              {product.quantity}
            </span>
          </span>
        </span>
      </span>
    </button>
  )
}
