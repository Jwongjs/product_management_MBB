import { useMemo, useReducer } from 'react'
import type { ReactNode } from 'react'
import { ProductsContext } from './ProductsContext'
import { initProducts, productsReducer } from './productsReducer'
import type { ProductDraft, ProductsContextValue } from '../types'

type Props = {
  seed?: ProductDraft[]
  children: ReactNode
}

/**
 * Holds the product list and hands every view the same set of intents.
 *
 * The reducer is where decisions live; this is only the wiring. Components
 * describe what happened ("decrement this id") and never compute the next
 * state themselves. That is what keeps the +/- steppers and the form's
 * quantity field from growing two different opinions about the floor.
 */
export default function ProductsProvider({ seed = [], children }: Props) {
  // `seed` is passed as the third argument so initProducts runs once on mount
  // rather than on every render.
  const [products, dispatch] = useReducer(productsReducer, seed, initProducts)

  // dispatch is referentially stable, so the only real dependency is products.
  const value = useMemo<ProductsContextValue>(
    () => ({
      products,
      addProduct: (draft) => dispatch({ type: 'add', draft }),
      updateProduct: (id, draft) => dispatch({ type: 'update', id, draft }),
      incrementQuantity: (id) => dispatch({ type: 'increment', id }),
      decrementQuantity: (id) => dispatch({ type: 'decrement', id }),
      removeProduct: (id) => dispatch({ type: 'remove', id }),
    }),
    [products],
  )

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
}
