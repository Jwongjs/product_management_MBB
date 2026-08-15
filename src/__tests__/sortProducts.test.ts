import { describe, expect, it } from 'vitest'
import { SORT_OPTIONS, sortProducts } from '../lib/sortProducts'
import type { Product } from '../types'

const product = (over: Partial<Product>): Product => ({
  id: crypto.randomUUID(),
  name: 'Widget A',
  category: 'Card Stock',
  description: '',
  price: 10,
  quantity: 5,
  imageUrl: null,
  ...over,
})

const products: Product[] = [
  product({ name: 'Widget C', category: 'Redemption', price: 30, quantity: 1 }),
  product({ name: 'Widget A', category: 'Vouchers', price: 10, quantity: 9 }),
  product({ name: 'Widget B', category: 'Card Stock', price: 20, quantity: 1 }),
]

const names = (sort: Parameters<typeof sortProducts>[1]) =>
  sortProducts(products, sort).map((p) => p.name)

describe('sortProducts', () => {
  it('sorts by name ascending', () => {
    expect(names('name')).toEqual(['Widget A', 'Widget B', 'Widget C'])
  })

  it('sorts by name descending', () => {
    expect(names('nameDesc')).toEqual(['Widget C', 'Widget B', 'Widget A'])
  })

  it('sorts by category', () => {
    expect(names('category')).toEqual(['Widget B', 'Widget C', 'Widget A'])
  })

  it('sorts by price ascending', () => {
    expect(names('priceAsc')).toEqual(['Widget A', 'Widget B', 'Widget C'])
  })

  it('sorts by price descending', () => {
    expect(names('priceDesc')).toEqual(['Widget C', 'Widget B', 'Widget A'])
  })

  it('sorts by quantity descending', () => {
    expect(names('qtyDesc')).toEqual(['Widget A', 'Widget B', 'Widget C'])
  })

  it('sorts by quantity ascending', () => {
    expect(names('qtyAsc')).toEqual(['Widget B', 'Widget C', 'Widget A'])
  })

  it('breaks ties by name, so equal values do not depend on insertion order', () => {
    // Widget B and Widget C both sit at quantity 1.
    expect(names('qtyAsc').slice(0, 2)).toEqual(['Widget B', 'Widget C'])
  })

  it('does not mutate the array it is given', () => {
    const before = products.map((p) => p.name)
    sortProducts(products, 'qtyDesc')
    expect(products.map((p) => p.name)).toEqual(before)
  })

  it('offers a label and a short label for every option', () => {
    for (const option of SORT_OPTIONS) {
      expect(option.label).not.toBe('')
      expect(option.short).not.toBe('')
    }
  })

  it('has no duplicate option ids', () => {
    const ids = SORT_OPTIONS.map((o) => o.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
