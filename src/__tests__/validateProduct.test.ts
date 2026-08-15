import { describe, expect, it } from 'vitest'
import { validateProduct } from '../lib/validateProduct'
import type { Product, ProductDraft } from '../types'

const draft = (over: Partial<ProductDraft> = {}): ProductDraft => ({
  name: 'Widget A',
  category: 'Card Stock',
  description: 'Seeded description.',
  price: '12.50',
  quantity: '4',
  imageUrl: null,
  ...over,
})

const existing: Product[] = [
  { id: 'a', name: 'Widget A', category: 'Card Stock', description: '', price: 12.5, quantity: 4, imageUrl: null },
  { id: 'b', name: 'Widget C', category: 'Redemption', description: '', price: 3, quantity: 2, imageUrl: null },
]

describe('name', () => {
  it('accepts a valid draft with no errors at all', () => {
    expect(validateProduct(draft({ name: 'Widget D' }), { products: existing })).toEqual({})
  })

  it('rejects an empty name', () => {
    expect(validateProduct(draft({ name: '' })).name).toMatch(/required/i)
  })

  it('rejects a name that is only whitespace', () => {
    expect(validateProduct(draft({ name: '   ' })).name).toMatch(/required/i)
  })

  it('rejects a duplicate name', () => {
    expect(validateProduct(draft({ name: 'Widget C' }), { products: existing }).name).toMatch(
      /already exists/i,
    )
  })

  it('treats duplicates case- and whitespace-insensitively', () => {
    expect(
      validateProduct(draft({ name: '  widget c ' }), { products: existing }).name,
    ).toMatch(/already exists/i)
  })

  it('does not count a product as a duplicate of itself while editing', () => {
    expect(
      validateProduct(draft({ name: 'Widget A' }), { products: existing, editingId: 'a' }).name,
    ).toBeUndefined()
  })

  it('still catches a clash with a different product while editing', () => {
    expect(
      validateProduct(draft({ name: 'Widget C' }), { products: existing, editingId: 'a' }).name,
    ).toMatch(/already exists/i)
  })
})

describe('category', () => {
  it('requires a category to be chosen', () => {
    expect(validateProduct(draft({ category: '' })).category).toMatch(/category/i)
  })
})

describe('price', () => {
  it('requires a price', () => {
    expect(validateProduct(draft({ price: '' })).price).toMatch(/required/i)
  })

  it('rejects a non-numeric price', () => {
    expect(validateProduct(draft({ price: 'free' })).price).toMatch(/number/i)
  })

  it('rejects a negative price', () => {
    expect(validateProduct(draft({ price: '-1' })).price).toMatch(/negative/i)
  })

  it('accepts a price of exactly 0', () => {
    expect(validateProduct(draft({ price: '0' })).price).toBeUndefined()
  })

  it('rejects more than two decimal places', () => {
    expect(validateProduct(draft({ price: '1.999' })).price).toMatch(/decimal/i)
  })
})

describe('quantity', () => {
  it('requires a quantity', () => {
    expect(validateProduct(draft({ quantity: '' })).quantity).toMatch(/required/i)
  })

  it('rejects a non-numeric quantity', () => {
    expect(validateProduct(draft({ quantity: 'lots' })).quantity).toMatch(/number/i)
  })

  it('rejects a negative quantity', () => {
    expect(validateProduct(draft({ quantity: '-5' })).quantity).toMatch(/negative/i)
  })

  it('rejects a fractional quantity', () => {
    expect(validateProduct(draft({ quantity: '3.5' })).quantity).toMatch(/whole number/i)
  })

  it('accepts a quantity of exactly 0', () => {
    expect(validateProduct(draft({ quantity: '0' })).quantity).toBeUndefined()
  })
})

describe('reporting', () => {
  it('reports every invalid field at once rather than stopping at the first', () => {
    const errors = validateProduct({
      name: '',
      category: '',
      description: '',
      price: '-1',
      quantity: '-1',
      imageUrl: null,
    })
    expect(Object.keys(errors).sort()).toEqual(['category', 'name', 'price', 'quantity'])
  })
})
