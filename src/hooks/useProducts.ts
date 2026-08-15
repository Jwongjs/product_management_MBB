import { useContext } from 'react'
import { ProductsContext } from '../state/ProductsContext'
import type { ProductsContextValue } from '../types'

/**
 * The only way components reach product state. Reading it through a hook
 * rather than importing the context directly means the missing-provider case
 * fails loudly at the call site instead of surfacing as `null` three renders
 * later. It also narrows the type, so callers never see the nullable form.
 */
export function useProducts(): ProductsContextValue {
  const value = useContext(ProductsContext)
  if (!value) {
    throw new Error('useProducts must be called inside a <ProductsProvider>')
  }
  return value
}
