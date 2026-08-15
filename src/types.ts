// The shared vocabulary. Domain types live here rather than beside one
// consumer, because the reducer, the validator, the context and the components
// all have to agree on them. Component prop types stay with their components.

export type Product = {
  id: string
  name: string
  category: string
  description: string
  price: number
  quantity: number
  /** Data URL, or null when the product falls back to a generated tile. */
  imageUrl: string | null
}

/**
 * What the form holds and what the reducer accepts. Every field is a string
 * because that is what an `<input>` gives back; the conversion to numbers
 * happens exactly once, inside the reducer.
 */
export type ProductDraft = {
  name: string
  category: string
  description: string
  price: string
  quantity: string
  imageUrl: string | null
}

/**
 * The validated fields only. `imageUrl` and `description` are optional and
 * carry no rule, so I excluded them. That keeps ProductErrors and the form's
 * focus order honest about what can actually fail.
 */
export type ProductField = Exclude<keyof ProductDraft, 'imageUrl' | 'description'>

// Only the invalid fields appear, so `{}` means "valid".
export type ProductErrors = Partial<Record<ProductField, string>>

export type ProductAction =
  | { type: 'add'; draft: ProductDraft }
  | { type: 'update'; id: string; draft: ProductDraft }
  | { type: 'increment'; id: string }
  | { type: 'decrement'; id: string }
  | { type: 'remove'; id: string }

export type ProductsContextValue = {
  products: Product[]
  addProduct: (draft: ProductDraft) => void
  updateProduct: (id: string, draft: ProductDraft) => void
  incrementQuantity: (id: string) => void
  decrementQuantity: (id: string) => void
  removeProduct: (id: string) => void
}

export type View = 'maintenance' | 'products'

export type SortId =
  | 'name'
  | 'nameDesc'
  | 'category'
  | 'priceAsc'
  | 'priceDesc'
  | 'qtyDesc'
  | 'qtyAsc'

export type Layout = 'grid' | 'list'
