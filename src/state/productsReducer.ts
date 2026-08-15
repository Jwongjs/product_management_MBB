import type { Product, ProductAction, ProductDraft } from '../types'

// The single home for every rule about what a product *is* and how its numbers
// may change. Pure and dependency-free on purpose: the reducer is the piece
// worth unit-testing, so nothing here touches React.

// Quantity is a count of physical things: whole numbers, never below zero.
// Clamped here rather than at the call sites so no caller can introduce a
// negative quantity by taking a different route into state.
function normalizeQuantity(value: string): number {
  const parsed = Number.parseInt(value, 10)
  if (Number.isNaN(parsed)) return 0
  return Math.max(0, parsed)
}

// Money, so two decimal places and never negative. The exponent shift rounds
// the *decimal* the user typed rather than its binary approximation:
// Math.round(10.005 * 100) gives 1000, because 10.005 is stored as
// 10.00499…; Number('10.005e2') is exactly 1000.5, which rounds to 10.01.
function normalizePrice(value: string): number {
  const parsed = Number.parseFloat(value)
  if (!Number.isFinite(parsed) || parsed <= 0) return 0
  return Number(`${Math.round(Number(`${parsed}e2`))}e-2`)
}

// Every write to a product goes through here, so add and update cannot drift
// apart on what "normalized" means.
function normalizeDraft({
  name,
  category,
  description,
  price,
  quantity,
  imageUrl,
}: ProductDraft) {
  return {
    name: name.trim(),
    category,
    description: description.trim(),
    price: normalizePrice(price),
    quantity: normalizeQuantity(quantity),
    imageUrl,
  }
}

export function makeProduct(draft: ProductDraft): Product {
  return { id: crypto.randomUUID(), ...normalizeDraft(draft) }
}

export function initProducts(seed: ProductDraft[] = []): Product[] {
  return seed.map(makeProduct)
}

export function productsReducer(
  state: Product[],
  action: ProductAction,
): Product[] {
  switch (action.type) {
    case 'add':
      return [...state, makeProduct(action.draft)]

    case 'update':
      return state.map((product) =>
        product.id === action.id
          ? { ...product, ...normalizeDraft(action.draft) }
          : product,
      )

    case 'increment':
      return state.map((product) =>
        product.id === action.id
          ? { ...product, quantity: product.quantity + 1 }
          : product,
      )

    // The floor lives here, not in the button's disabled attribute. Disabling
    // the control is the visible half of the rule; this is the half that holds.
    case 'decrement':
      return state.map((product) =>
        product.id === action.id
          ? { ...product, quantity: Math.max(0, product.quantity - 1) }
          : product,
      )

    // Removal is only legal at quantity 0. Enforced here so the rule cannot be
    // bypassed by a caller that forgets to check.
    case 'remove':
      return state.filter(
        (product) => !(product.id === action.id && product.quantity === 0),
      )

    default: {
      // Typed as `never`, so adding a case to ProductAction without handling it
      // here is a compile error rather than a button that silently does
      // nothing. The throw covers the same mistake at runtime.
      const unhandled: never = action
      throw new Error(
        `productsReducer: unknown action ${JSON.stringify(unhandled)}`,
      )
    }
  }
}
