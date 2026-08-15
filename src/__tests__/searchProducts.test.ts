import { describe, expect, it } from 'vitest'
import { searchProducts } from '../lib/searchProducts'
import type { Product } from '../types'

const product = (over: Partial<Product>): Product => ({
  id: crypto.randomUUID(),
  name: 'Widget A',
  category: 'Card Stock',
  description: 'A hidden description mentioning zebra.',
  price: 10,
  quantity: 5,
  imageUrl: null,
  ...over,
})

const products: Product[] = [
  product({ name: 'Contactless Card Blank', category: 'Card Stock' }),
  product({ name: 'Cabin Luggage Set', category: 'Redemption' }),
  product({ name: 'Merchant Dining Voucher', category: 'Vouchers' }),
]

const names = (query: string) => searchProducts(products, query).map((p) => p.name)

describe('searchProducts', () => {
  it('returns everything for an empty query', () => {
    expect(searchProducts(products, '')).toHaveLength(3)
  })

  it('returns everything for a whitespace-only query', () => {
    expect(searchProducts(products, '   ')).toHaveLength(3)
  })

  it('matches on part of a name', () => {
    expect(names('luggage')).toEqual(['Cabin Luggage Set'])
  })

  it('ignores case', () => {
    expect(names('MERCHANT')).toEqual(['Merchant Dining Voucher'])
  })

  it('ignores surrounding whitespace in the query', () => {
    expect(names('  voucher  ')).toEqual(['Merchant Dining Voucher'])
  })

  it('matches on category as well as name', () => {
    expect(names('redemption')).toEqual(['Cabin Luggage Set'])
  })

  it('can match several products at once', () => {
    // "ca" is in "Card" and "Cabin", but not in "Merchant Dining Voucher"
    // or its category. A substring match is narrower than it first looks.
    expect(names('ca')).toEqual(['Contactless Card Blank', 'Cabin Luggage Set'])
  })

  it('does not match on the description, which the panel never shows', () => {
    expect(names('zebra')).toEqual([])
  })

  it('returns an empty list when nothing matches', () => {
    expect(names('nothing here')).toEqual([])
  })

  it('preserves the incoming order', () => {
    expect(names('c')).toEqual([
      'Contactless Card Blank',
      'Cabin Luggage Set',
      'Merchant Dining Voucher',
    ])
  })

  it('does not mutate the array it is given', () => {
    const before = products.map((p) => p.name)
    searchProducts(products, 'luggage')
    expect(products.map((p) => p.name)).toEqual(before)
  })
})
