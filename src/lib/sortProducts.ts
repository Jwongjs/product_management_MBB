import type { Product, SortId } from '../types'

// Ordering is presentation, not a product rule, so it lives here rather than in
// the reducer. Shared by both views so the two lists can't disagree about what
// "Quantity, high to low" means.

export type SortOption = {
  id: SortId
  label: string
  short: string
}

export const SORT_OPTIONS: SortOption[] = [
  { id: 'name', label: 'Name A–Z', short: 'A–Z' },
  { id: 'nameDesc', label: 'Name Z–A', short: 'Z–A' },
  { id: 'category', label: 'Category A–Z', short: 'Cat.' },
  { id: 'priceAsc', label: 'Price, low to high', short: 'RM ▴' },
  { id: 'priceDesc', label: 'Price, high to low', short: 'RM ▾' },
  { id: 'qtyDesc', label: 'Quantity, high to low', short: 'Qty ▾' },
  { id: 'qtyAsc', label: 'Quantity, low to high', short: 'Qty ▴' },
]

const byName = (a: Product, b: Product) => a.name.localeCompare(b.name)

export function sortProducts(products: Product[], sort: SortId): Product[] {
  // Copy first: Array.prototype.sort mutates in place, and `products` is state.
  return [...products].sort((a, b) => {
    // Every non-name sort falls back to name, so equal values order
    // predictably instead of depending on insertion order.
    if (sort === 'nameDesc') return b.name.localeCompare(a.name)
    if (sort === 'category') return a.category.localeCompare(b.category) || byName(a, b)
    if (sort === 'priceAsc') return a.price - b.price || byName(a, b)
    if (sort === 'priceDesc') return b.price - a.price || byName(a, b)
    if (sort === 'qtyDesc') return b.quantity - a.quantity || byName(a, b)
    if (sort === 'qtyAsc') return a.quantity - b.quantity || byName(a, b)
    return byName(a, b)
  })
}
