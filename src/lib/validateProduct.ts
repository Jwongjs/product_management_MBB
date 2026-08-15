import type { Product, ProductDraft, ProductErrors } from '../types'

// I kept validation separate from the reducer on purpose. The reducer
// normalizes: it accepts whatever it is given and stores something sane, so
// state can never go bad. This decides whether to accept the submission at
// all, and produces the messages the form shows. Silent clamping on its own
// would leave the user wondering why they typed -5 and got 0.

type Options = {
  products?: Product[]
  editingId?: string | null
}

export function validateProduct(
  draft: ProductDraft,
  { products = [], editingId = null }: Options = {},
): ProductErrors {
  const errors: ProductErrors = {}

  const name = draft.name.trim()
  if (name === '') {
    errors.name = 'Product name is required.'
  } else if (
    products.some(
      (product) =>
        product.id !== editingId &&
        product.name.trim().toLowerCase() === name.toLowerCase(),
    )
  ) {
    errors.name = 'A product with this name already exists.'
  }

  if (!draft.category) {
    errors.category = 'Choose a category.'
  }

  const price = draft.price.trim()
  if (price === '') {
    errors.price = 'Price is required.'
  } else if (!Number.isFinite(Number(price))) {
    errors.price = 'Price must be a number.'
  } else if (Number(price) < 0) {
    errors.price = 'Price cannot be negative.'
  } else if (!/^\d*(\.\d{1,2})?$/.test(price)) {
    errors.price = 'Price can have at most 2 decimal places.'
  }

  const quantity = draft.quantity.trim()
  if (quantity === '') {
    errors.quantity = 'Quantity is required.'
  } else if (!Number.isFinite(Number(quantity))) {
    errors.quantity = 'Quantity must be a number.'
  } else if (Number(quantity) < 0) {
    errors.quantity = 'Quantity cannot be negative.'
  } else if (!Number.isInteger(Number(quantity))) {
    errors.quantity = 'Quantity must be a whole number.'
  }

  return errors
}
