import { useProducts } from '../../hooks/useProducts'
import CurrentProducts from './CurrentProducts'
import ProductForm from './ProductForm'

type Props = {
  editingId: string | null
  onEdit: (id: string) => void
  onSaved: () => void
  onCancel: () => void
  onRequestRemove: () => void
}

export default function MaintenanceView({
  editingId,
  onEdit,
  onSaved,
  onCancel,
  onRequestRemove,
}: Props) {
  const { products } = useProducts()
  const editingProduct = products.find((p) => p.id === editingId) ?? null

  return (
    <main className="mx-auto grid max-w-[1000px] grid-cols-[repeat(auto-fit,minmax(340px,1fr))] items-start gap-6 px-8 pb-18 pt-12">
      {/* Remounting on the bound product resets the draft, with no prop-to-state sync. */}
      <ProductForm
        key={editingProduct?.id ?? 'new'}
        product={editingProduct}
        onSaved={onSaved}
        onCancel={onCancel}
        onRemove={onRequestRemove}
      />
      <CurrentProducts editingId={editingId} onEdit={onEdit} />
    </main>
  )
}
