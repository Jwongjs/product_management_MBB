import { stepperButton } from '../../lib/styles'
import type { Product } from '../../types'

type Props = {
  product: Product
  onIncrement: () => void
  onDecrement: () => void
}

/**
 * A − / + pair with no readout of its own: in the table the quantity lives in
 * its own right-aligned column, and printing it twice in the same row is noise.
 *
 * Fully presentational: a product and two callbacks in, no state and no
 * context, so it would drop into a drawer or a bulk-edit screen unchanged.
 */
export default function QuantityStepper({ product, onIncrement, onDecrement }: Props) {
  const atFloor = product.quantity === 0

  return (
    <div className="flex items-center overflow-hidden rounded-md border border-line">
      <button
        type="button"
        onClick={onDecrement}
        disabled={atFloor}
        title={atFloor ? 'Quantity cannot go below 0' : undefined}
        aria-label={`Decrease quantity of ${product.name}`}
        className={stepperButton}
      >
        −
      </button>
      <span aria-hidden="true" className="h-[30px] w-px flex-none bg-line" />
      <button
        type="button"
        onClick={onIncrement}
        aria-label={`Increase quantity of ${product.name}`}
        className={stepperButton}
      >
        +
      </button>
    </div>
  )
}
