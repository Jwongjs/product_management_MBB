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
 * One record in the products table. Read-only like the card: the same data in
 * a denser register, for when the list is being scanned rather than browsed.
 */
export default function ProductRow({ product, onOpen }: Props) {
  const isOutOfStock = product.quantity === 0
  const tile = tileColors(product.name, { muted: isOutOfStock })

  return (
    <tr
      className={`border-t border-line-soft transition-colors ${
        isOutOfStock ? 'bg-canvas' : 'hover:bg-canvas-soft'
      }`}
    >
      <td className="px-4 py-2">
        <span className="flex items-center gap-3">
          <span
            className="grid h-9 w-12 flex-none place-items-center overflow-hidden rounded text-xs font-bold"
            style={{ background: tile.background, color: tile.color }}
          >
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              initialsFor(product.name)
            )}
          </span>
          {/* The name is the control here rather than the whole row: a <tr> is
              not focusable, and an onClick on one is a mouse-only affordance. */}
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className={`rounded font-semibold underline-offset-[3px] hover:underline ${focusRing} ${
              isOutOfStock ? 'text-ink-500' : 'text-ink-900'
            }`}
          >
            {product.name}
          </button>
          {isOutOfStock && <OutOfStockBadge />}
        </span>
      </td>

      <td className="whitespace-nowrap px-4 py-2 text-ink-500">{product.category}</td>

      <td className="whitespace-nowrap px-4 py-2 text-right tabular-nums text-ink-500">
        {formatPrice(product.price)}
      </td>

      {/* Quantities are numbers, so they are right-aligned and tabular. The
          column is meant to be compared down, not read across. */}
      <td
        className={`whitespace-nowrap px-4 py-2 text-right text-[15px] font-semibold tabular-nums ${
          isOutOfStock ? 'text-ink-300' : 'text-ink-900'
        }`}
      >
        {product.quantity}
      </td>
    </tr>
  )
}
