import { initialsFor, tileColors } from '../../lib/tile'
import { formatPrice } from '../../lib/formatPrice'
import { btnSecondary } from '../../lib/styles'
import Modal from '../shared/Modal'
import OutOfStockBadge from '../shared/OutOfStockBadge'
import type { Product } from '../../types'

const statLabel =
  'text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-500'

type Props = {
  product: Product
  onClose: () => void
}

/**
 * The full record for one product, opened from the listing. Read-only: this is
 * still the browsing surface, so it ends at "Edit in Maintenance" rather than
 * turning into a second form.
 */
export default function ProductDetailDialog({ product, onClose }: Props) {
  const isOutOfStock = product.quantity === 0
  const tile = tileColors(product.name, { muted: isOutOfStock })

  return (
    <Modal labelledBy="product-detail-title" onClose={onClose} widthClass="max-w-[480px]">
      <div
        className="flex aspect-[16/7] items-center justify-center overflow-hidden rounded-t-card"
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
      </div>

      <div className="flex flex-col gap-4 p-6">
        <div className="flex flex-col items-start gap-2">
          <h2
            id="product-detail-title"
            className="text-lg font-bold leading-tight text-pretty text-ink-950"
          >
            {product.name}
          </h2>
          {isOutOfStock ? (
            <OutOfStockBadge />
          ) : (
            <span className="text-[13px] text-ink-500">{product.category}</span>
          )}
        </div>

        <dl className="flex items-end gap-8 border-y border-line-soft py-3.5">
          {isOutOfStock && (
            <div className="flex flex-col gap-1">
              <dt className={statLabel}>Category</dt>
              <dd className="text-sm font-semibold text-ink-900">{product.category}</dd>
            </div>
          )}
          <div className="flex flex-col gap-1">
            <dt className={statLabel}>Unit price</dt>
            <dd className="text-sm font-semibold tabular-nums text-ink-900">
              {formatPrice(product.price)}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className={statLabel}>Quantity</dt>
            <dd
              className={`text-sm font-semibold tabular-nums ${
                isOutOfStock ? 'text-ink-300' : 'text-ink-900'
              }`}
            >
              {product.quantity}
            </dd>
          </div>
        </dl>

        {/* An empty description says so rather than collapsing, so the dialog
            doesn't silently change shape between products. */}
        {product.description ? (
          <p className="text-sm leading-relaxed text-pretty text-ink-700">
            {product.description}
          </p>
        ) : (
          <p className="text-sm italic leading-relaxed text-ink-300">
            No description for this product.
          </p>
        )}

        <div className="flex justify-end pt-1">
          <button type="button" autoFocus onClick={onClose} className={btnSecondary}>
            Close
          </button>
        </div>
      </div>
    </Modal>
  )
}
