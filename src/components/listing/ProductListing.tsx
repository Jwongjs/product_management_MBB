import { useMemo, useState } from 'react'
import { useProducts } from '../../hooks/useProducts'
import { btnPrimary, btnQuiet, cardSurface, focusRingInset } from '../../lib/styles'
import { SORT_OPTIONS, sortProducts } from '../../lib/sortProducts'
import { searchProducts } from '../../lib/searchProducts'
import SearchField from '../shared/SearchField'
import ProductCard from './ProductCard'
import ProductRow from './ProductRow'
import ProductDetailDialog from './ProductDetailDialog'
import type { Layout, SortId } from '../../types'

const columnHead =
  'px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-500'

function GridIcon() {
  return (
    <span aria-hidden="true" className="grid h-[11px] w-[11px] grid-cols-2 gap-[2px]">
      <span className="bg-current" />
      <span className="bg-current" />
      <span className="bg-current" />
      <span className="bg-current" />
    </span>
  )
}

function ListIcon() {
  return (
    <span aria-hidden="true" className="flex w-[11px] flex-col gap-[2px]">
      <span className="h-[2px] bg-current" />
      <span className="h-[2px] bg-current" />
      <span className="h-[2px] bg-current" />
    </span>
  )
}

type Props = {
  onGoToMaintenance: () => void
}

/**
 * The Products view: a read-only catalog of what exists. Everything that
 * changes a product lives on Maintenance, so this screen has no controls
 * beyond how to find and look at the list.
 */
export default function ProductListing({ onGoToMaintenance }: Props) {
  const { products } = useProducts()
  const [sort, setSort] = useState<SortId>('name')
  const [layout, setLayout] = useState<Layout>('grid')
  const [query, setQuery] = useState('')
  const [detailId, setDetailId] = useState<string | null>(null)

  // Search first, then sort: ordering the results of a filter, rather than
  // filtering an ordering, so the comparator never sees rows that were dropped.
  const matches = useMemo(() => searchProducts(products, query), [products, query])
  const sorted = useMemo(() => sortProducts(matches, sort), [matches, sort])

  // Derived, so the dialog always shows live data and closes by itself if the
  // product it is describing stops existing.
  const detailProduct = products.find((p) => p.id === detailId) ?? null

  const hasProducts = products.length > 0
  const isSearching = query.trim() !== ''

  const segment = (active: boolean) =>
    `flex h-8 items-center gap-[7px] px-3 text-[13px] transition-colors ${
      active
        ? 'bg-ink-900 font-bold text-white'
        : 'bg-surface font-semibold text-ink-500 hover:bg-canvas hover:text-ink-900'
    } ${focusRingInset}`

  return (
    <main className="mx-auto max-w-[1180px] px-8 pb-16 pt-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="flex items-baseline gap-2.5">
          <h1 className="text-[22px] font-bold tracking-[-0.01em] text-ink-950">
            Products
          </h1>
          <span className="text-[22px] tabular-nums text-ink-500">
            {/* While filtering, the bare total would be a lie about what is on
                screen, so it shows both numbers instead. */}
            {isSearching
              ? `(${sorted.length} of ${products.length})`
              : `(${products.length})`}
          </span>
        </div>

        {/* One toolbar rather than a second full-width row: search, ordering
            and layout are all "how do I look at this list", and they belong
            together. It wraps as a unit on a narrow window. */}
        {hasProducts && (
          <div className="flex flex-wrap items-center gap-3">
            <SearchField
              value={query}
              onChange={setQuery}
              label="Search products by name or category"
              placeholder="Search name or category…"
              className="w-56"
            />

            <div className="flex items-center gap-2">
              <label htmlFor="product-sort" className="text-xs font-semibold text-ink-500">
                Sort
              </label>
              <select
                id="product-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortId)}
                className="h-8 rounded-md border border-line bg-surface px-2 text-[13px] text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {SORT_OPTIONS.map(({ id, label }) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div
              role="group"
              aria-label="Layout"
              className="flex items-center overflow-hidden rounded-md border border-line"
            >
              <button
                type="button"
                aria-pressed={layout === 'grid'}
                onClick={() => setLayout('grid')}
                className={segment(layout === 'grid')}
              >
                <GridIcon />
                Grid
              </button>
              <button
                type="button"
                aria-pressed={layout === 'list'}
                onClick={() => setLayout('list')}
                className={`${segment(layout === 'list')} border-l border-line`}
              >
                <ListIcon />
                List
              </button>
            </div>
          </div>
        )}
      </div>

      {!hasProducts && (
        <div className="flex max-w-[520px] flex-col items-start gap-3.5 rounded-card border border-line bg-surface px-10 py-14">
          <span
            aria-hidden="true"
            className="h-7 w-11 rounded border-2 border-dashed border-line-strong"
          />
          <h2 className="text-[17px] font-semibold text-ink-900">No products yet</h2>
          <p className="text-sm leading-relaxed text-pretty text-ink-500">
            Everything you add in Maintenance shows up here. Quantity and removal are
            handled there too.
          </p>
          <button
            type="button"
            onClick={onGoToMaintenance}
            className={`${btnPrimary} mt-1.5`}
          >
            Go to Maintenance
          </button>
        </div>
      )}

      {/* Distinct from the first-run empty state: "add your first product" is
          actively wrong advice when there are twelve and a typo in the box. */}
      {hasProducts && sorted.length === 0 && (
        <div className="flex max-w-[520px] flex-col items-start gap-2 rounded-card border border-line bg-surface px-10 py-12">
          <h2 className="text-[17px] font-semibold text-ink-900">No matches</h2>
          <p className="text-sm leading-relaxed text-pretty text-ink-500">
            Nothing here is called “{query.trim()}”, and no category matches it either.
          </p>
          <button type="button" onClick={() => setQuery('')} className={btnQuiet}>
            Clear search
          </button>
        </div>
      )}

      {sorted.length > 0 && layout === 'grid' && (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(216px,1fr))] gap-5">
          {sorted.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpen={() => setDetailId(product.id)}
            />
          ))}
        </div>
      )}

      {sorted.length > 0 && layout === 'list' && (
        // The wrapper scrolls sideways rather than letting the table squeeze its
        // columns to nothing on a narrow window.
        <div className={`${cardSurface} overflow-x-auto`}>
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <caption className="sr-only">
              Products, with category, unit price and quantity
            </caption>
            <thead>
              <tr className="bg-canvas-soft text-left">
                <th scope="col" className={columnHead}>
                  Product
                </th>
                <th scope="col" className={columnHead}>
                  Category
                </th>
                <th scope="col" className={`${columnHead} text-right`}>
                  Unit price
                </th>
                <th scope="col" className={`${columnHead} text-right`}>
                  Qty
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((product) => (
                <ProductRow
                  key={product.id}
                  product={product}
                  onOpen={() => setDetailId(product.id)}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {detailProduct && (
        <ProductDetailDialog
          product={detailProduct}
          onClose={() => setDetailId(null)}
        />
      )}
    </main>
  )
}
