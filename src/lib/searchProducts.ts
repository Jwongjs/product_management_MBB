import type { Product } from '../types'

/**
 * Filters by name and category only, the two fields the maintenance panel
 * actually shows. I left the description out: matching on text the user cannot
 * see would produce rows that appear to have nothing to do with what was
 * typed, which reads as a bug rather than a feature.
 *
 * Pure and case-insensitive. An empty or whitespace-only query returns the
 * list untouched rather than nothing.
 */
export function searchProducts(products: Product[], query: string): Product[] {
  const needle = query.trim().toLowerCase()
  if (needle === '') return products

  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(needle) ||
      product.category.toLowerCase().includes(needle),
  )
}
