import { useState } from 'react'
import AppHeader from './components/AppHeader'
import ConfirmRemoveDialog from './components/ConfirmRemoveDialog'
import MaintenanceView from './components/maintenance/MaintenanceView'
import ProductListing from './components/listing/ProductListing'
import { useProducts } from './hooks/useProducts'
import type { View } from './types'

/**
 * Owns navigation and selection only. Product data reaches the views through
 * ProductsContext, so App is not a pass-through for state it never reads.
 */
export default function App() {
  const { products, removeProduct } = useProducts()

  const [view, setView] = useState<View>('products')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [pendingRemovalId, setPendingRemovalId] = useState<string | null>(null)

  const pendingRemoval = products.find((p) => p.id === pendingRemovalId) ?? null

  function handleEdit(id: string) {
    setEditingId(id)
    setView('maintenance')
  }

  // The form has already written to state by the time this runs; App only
  // decides where the user lands afterwards.
  function handleSaved() {
    setEditingId(null)
    setView('products')
  }

  // Cancel abandons the edit and returns the form to its default "Add product"
  // state. It stays on Maintenance: the user is mid-task here, and navigating
  // away on a cancel would undo more than they asked to undo.
  function handleCancel() {
    setEditingId(null)
  }

  function handleConfirmRemove() {
    if (!pendingRemovalId) return
    removeProduct(pendingRemovalId)
    setPendingRemovalId(null)
    // The removed product may be the one bound to the form; clearing the binding
    // returns it to "Add product" rather than leaving it pointed at nothing.
    if (pendingRemovalId === editingId) setEditingId(null)
  }

  return (
    <div className="min-h-screen bg-canvas text-ink-700">
      <AppHeader view={view} onChangeView={setView} />

      {view === 'maintenance' ? (
        <MaintenanceView
          editingId={editingId}
          onEdit={handleEdit}
          onSaved={handleSaved}
          onCancel={handleCancel}
          onRequestRemove={() => setPendingRemovalId(editingId)}
        />
      ) : (
        <ProductListing onGoToMaintenance={() => setView('maintenance')} />
      )}

      {pendingRemoval && (
        <ConfirmRemoveDialog
          product={pendingRemoval}
          onCancel={() => setPendingRemovalId(null)}
          onConfirm={handleConfirmRemove}
        />
      )}
    </div>
  )
}
