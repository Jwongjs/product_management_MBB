import { describe, expect, it } from 'vitest'
import { initProducts, makeProduct, productsReducer } from '../state/productsReducer'
import type { ProductAction, ProductDraft } from '../types'

const draft = (over: Partial<ProductDraft> = {}): ProductDraft => ({
  name: 'Widget A',
  category: 'Card Stock',
  description: 'Seeded description.',
  price: '12.50',
  quantity: '4',
  imageUrl: null,
  ...over,
})

const seeded = () => initProducts([draft(), draft({ name: 'Widget C' })])

describe('initProducts', () => {
  it('assigns a unique id to every seeded product', () => {
    const products = seeded()
    expect(products).toHaveLength(2)
    expect(new Set(products.map((p) => p.id)).size).toBe(2)
  })

  it('normalizes seeded values into their stored types', () => {
    const [product] = initProducts([draft({ name: '  Widget A  ' })])
    expect(product).toMatchObject({
      name: 'Widget A',
      category: 'Card Stock',
      price: 12.5,
      quantity: 4,
    })
  })

  it('returns an empty list when given no seed', () => {
    expect(initProducts()).toEqual([])
  })
})

describe('makeProduct', () => {
  it('clamps a negative quantity to the floor of 0', () => {
    expect(makeProduct(draft({ quantity: '-5' })).quantity).toBe(0)
  })

  it('truncates a fractional quantity to a whole number', () => {
    expect(makeProduct(draft({ quantity: '3.7' })).quantity).toBe(3)
  })

  it('falls back to 0 for an unparseable quantity', () => {
    expect(makeProduct(draft({ quantity: 'abc' })).quantity).toBe(0)
  })

  it('clamps a negative price to 0', () => {
    expect(makeProduct(draft({ price: '-9.99' })).price).toBe(0)
  })

  it('rounds price to two decimal places', () => {
    expect(makeProduct(draft({ price: '10.005' })).price).toBe(10.01)
  })

  it('trims the description', () => {
    expect(makeProduct(draft({ description: '  spaced  ' })).description).toBe('spaced')
  })

  it('keeps an empty description empty rather than inventing one', () => {
    expect(makeProduct(draft({ description: '   ' })).description).toBe('')
  })
})

describe('add', () => {
  it('appends a normalized product', () => {
    const state = initProducts([])
    const next = productsReducer(state, { type: 'add', draft: draft() })
    expect(next).toHaveLength(1)
    expect(next[0]).toMatchObject({ name: 'Widget A', price: 12.5, quantity: 4 })
    expect(next[0].id).toEqual(expect.any(String))
  })

  it('does not mutate the previous state', () => {
    const state = seeded()
    productsReducer(state, { type: 'add', draft: draft({ name: 'Widget D' }) })
    expect(state).toHaveLength(2)
  })
})

describe('update', () => {
  it('writes every editable field back to the same record', () => {
    const state = seeded()
    const { id } = state[0]
    const next = productsReducer(state, {
      type: 'update',
      id,
      draft: draft({ name: 'Widget B', category: 'Redemption', price: '3', quantity: '9' }),
    })
    expect(next[0]).toEqual({
      id,
      name: 'Widget B',
      category: 'Redemption',
      description: 'Seeded description.',
      price: 3,
      quantity: 9,
      imageUrl: null,
    })
  })

  it('leaves other products untouched', () => {
    const state = seeded()
    const next = productsReducer(state, {
      type: 'update',
      id: state[0].id,
      draft: draft({ name: 'Widget B' }),
    })
    expect(next[1]).toBe(state[1])
  })

  it('applies the same quantity floor as add', () => {
    const state = seeded()
    const next = productsReducer(state, {
      type: 'update',
      id: state[0].id,
      draft: draft({ quantity: '-2' }),
    })
    expect(next[0].quantity).toBe(0)
  })

  it('ignores an id that is not in the list', () => {
    const state = seeded()
    expect(productsReducer(state, { type: 'update', id: 'nope', draft: draft() })).toEqual(state)
  })
})

describe('increment', () => {
  it('raises the quantity of the targeted product by one', () => {
    const state = seeded()
    const next = productsReducer(state, { type: 'increment', id: state[0].id })
    expect(next[0].quantity).toBe(5)
    expect(next[1].quantity).toBe(4)
  })
})

describe('decrement', () => {
  it('lowers the quantity of the targeted product by one', () => {
    const state = seeded()
    const next = productsReducer(state, { type: 'decrement', id: state[0].id })
    expect(next[0].quantity).toBe(3)
  })

  it('floors at 0 rather than going negative', () => {
    const state = initProducts([draft({ quantity: '0' })])
    const next = productsReducer(state, { type: 'decrement', id: state[0].id })
    expect(next[0].quantity).toBe(0)
  })
})

describe('remove', () => {
  it('deletes a product whose quantity is 0', () => {
    const state = initProducts([draft({ quantity: '0' })])
    expect(productsReducer(state, { type: 'remove', id: state[0].id })).toEqual([])
  })

  it('refuses to delete a product that still has stock', () => {
    const state = seeded()
    expect(productsReducer(state, { type: 'remove', id: state[0].id })).toEqual(state)
  })
})

describe('unknown actions', () => {
  it('throws rather than silently returning the old state', () => {
    // The cast is the point: TypeScript already rejects this action, so the
    // only way to reach the runtime guard is to lie to the compiler.
    const bogus = { type: 'explode' } as unknown as ProductAction
    expect(() => productsReducer(seeded(), bogus)).toThrow(/explode/)
  })
})
