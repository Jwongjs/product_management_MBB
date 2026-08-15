import { createContext } from 'react'
import type { ProductsContextValue } from '../types'

// I kept this in its own module so the provider file exports only a component;
// mixing the two breaks React Fast Refresh. `null` is the "no provider above
// me" case, which useProducts turns into a thrown error.
export const ProductsContext = createContext<ProductsContextValue | null>(null)
