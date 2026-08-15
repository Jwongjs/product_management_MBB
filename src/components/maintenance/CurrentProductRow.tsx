import { formatPrice } from '../../lib/formatPrice'
import { focusRing } from '../../lib/styles'
import OutOfStockBadge from '../shared/OutOfStockBadge'
import QuantityStepper from '../shared/QuantityStepper'
import type { Product } from '../../types'

type Props = {
  product: Product
  isSelected: boolean
  onEdit: () => void
  onIncrement: () => void
  onDecrement: () => void
}

/**
 * One line in the maintenance index. Named for its panel rather than sharing
 * `ProductRow` with the listing: that one is a read-only `<tr>` in the catalog,
 * this one is the working row where quantity is actually adjusted.
 */
export default function CurrentProductRow({
  product,
  isSelected,
  onEdit,
  onIncrement,
  onDecrement,
}: Props) {
  const isOutOfStock = product.quantity === 0

  return (
    <div
      className={`flex items-center gap-3 border-l-2 py-2 pl-2 pr-2.5 ${
        isSelected
          ? 'border-accent bg-accent-soft'
          : `border-transparent ${isOutOfStock ? 'bg-canvas' : 'bg-transparent'}`
      }`}
    >
      <span className="flex min-w-0 flex-1 flex-col items-start gap-1">
        <span
          className={`w-full truncate text-sm ${
            isSelected ? 'font-bold' : 'font-medium'
          } ${isOutOfStock ? 'text-ink-500' : 'text-ink-900'}`}
        >
          {product.name}
        </span>
        {isOutOfStock ? (
          <OutOfStockBadge />
        ) : (
          <span className="truncate text-[11px] text-ink-500">{product.category}</span>
        )}
      </span>

      <span className="min-w-[62px] flex-none text-right text-[13px] tabular-nums text-ink-500">
        {formatPrice(product.price)}
      </span>

      <span
        className={`min-w-[40px] flex-none text-right text-sm font-semibold tabular-nums ${
          isOutOfStock ? 'text-ink-300' : 'text-ink-700'
        }`}
      >
        {product.quantity}
      </span>

      <QuantityStepper
        product={product}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
      />

      <button
        type="button"
        onClick={onEdit}
        aria-label={`Edit ${product.name}`}
        className={`h-8 w-11 flex-none rounded-md border border-line bg-surface text-xs font-semibold text-ink-900 transition-colors hover:border-line-strong hover:bg-canvas ${focusRing}`}
      >
        Edit
      </button>
    </div>
  )
}
