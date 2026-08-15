import { focusRing } from '../lib/styles'
import Modal from './shared/Modal'
import type { Product } from '../types'

type Props = {
  product: Product
  onCancel: () => void
  onConfirm: () => void
}

export default function ConfirmRemoveDialog({ product, onCancel, onConfirm }: Props) {
  return (
    <Modal labelledBy="confirm-remove-title" onClose={onCancel}>
      <div className="p-6">
        <h2 id="confirm-remove-title" className="text-[17px] font-bold text-ink-950">
          Remove this product?
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-500">
          <strong className="text-ink-900">{product.name}</strong> will be permanently
          erased from the product list. This action is irreversible!
        </p>
        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            autoFocus
            onClick={onCancel}
            className={`h-10 rounded-md border border-line bg-surface px-4 text-sm font-semibold text-ink-900 transition-colors hover:border-line-strong hover:bg-canvas ${focusRing}`}
          >
            Keep it
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`h-10 rounded-md border border-ink-700 bg-ink-700 px-4 text-sm font-bold text-white transition-colors hover:bg-ink-900 ${focusRing}`}
          >
            Remove
          </button>
        </div>
      </div>
    </Modal>
  )
}
