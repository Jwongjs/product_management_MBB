import { useMemo, useState } from 'react'
import { useProducts } from '../../hooks/useProducts'
import { SORT_OPTIONS, sortProducts } from '../../lib/sortProducts'
import { searchProducts } from '../../lib/searchProducts'
import { btnQuiet } from '../../lib/styles'
import CurrentProductRow from './CurrentProductRow'
import Pagination from '../shared/Pagination'
import SearchField from '../shared/SearchField'
import type { SortId } from '../../types'

const PAGE_SIZE = 10

const columnLabel =
  'text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-500'

type Props = {
  editingId: string | null
  onEdit: (id: string) => void
}

/**
 * The maintenance-side index, and the working surface: what exists, which one
 * the form is bound to, and where quantity is adjusted. The Products view is a
 * read-only catalog, so every mutation in the app starts here.
 */
export default function CurrentProducts({ editingId, onEdit }: Props) {
  const { products, incrementQuantity, decrementQuantity } = useProducts()
  const [sort, setSort] = useState<SortId>('name')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  // Search first, then sort: ordering the results of a filter, rather than
  // filtering an ordering, so the comparator never sees rows that were dropped.
  const matches = useMemo(() => searchProducts(products, query), [products, query])
  const sorted = useMemo(() => sortProducts(matches, sort), [matches, sort])

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  // Clamped on read rather than corrected in an effect: removing the last
  // product on page 3 lands you on page 2 without a render showing nothing.
  const currentPage = Math.min(page, totalPages)
  const visible = sorted.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const isSearching = query.trim() !== ''
  const hasProducts = products.length > 0

  return (
    <aside className="w-full rounded-card border border-line bg-surface p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-1 pb-3">
        <h2 className="flex items-baseline gap-[7px] text-sm font-bold text-ink-950">
          Current products
          <span className="text-sm font-normal tabular-nums text-ink-500">
            {/* While filtering, the bare total would be a lie about what is on
                screen, so it shows both numbers instead. */}
            {isSearching
              ? `(${sorted.length} of ${products.length})`
              : `(${products.length})`}
          </span>
        </h2>
        {hasProducts && (
          <select
            aria-label="Sort current products"
            value={sort}
            onChange={(event) => setSort(event.target.value as SortId)}
            className="h-7 rounded border border-line bg-surface pl-1.5 pr-0.5 text-xs font-semibold text-ink-700 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            {SORT_OPTIONS.map(({ id, short, label }) => (
              <option key={id} value={id} title={label}>
                {short}
              </option>
            ))}
          </select>
        )}
      </div>

      {hasProducts && (
        <SearchField
          value={query}
          onChange={(next) => {
            setQuery(next)
            // A narrowed list makes the old page number meaningless.
            setPage(1)
          }}
          label="Search current products by name or category"
          placeholder="Search name or category…"
          className="mx-1 mb-3"
        />
      )}

      {!hasProducts && (
        <p className="mx-1 mb-1.5 mt-1 border-t border-line-soft pt-4 text-[13px] leading-relaxed text-pretty text-ink-500">
          Nothing here yet. Add your first product with the form.
        </p>
      )}

      {hasProducts && sorted.length === 0 && (
        <div className="mx-1 mb-1.5 flex flex-col items-start gap-1 border-t border-line-soft pt-4">
          <p className="text-[13px] leading-relaxed text-pretty text-ink-500">
            No products match “{query.trim()}”.
          </p>
          <button type="button" onClick={() => setQuery('')} className={btnQuiet}>
            Clear search
          </button>
        </div>
      )}

      {sorted.length > 0 && (
        <>
          {/* Column strip, mirroring the row's own spacing so each label lands
              over its column rather than near it. */}
          <div className="flex items-center gap-3 border-y border-line-soft border-l-2 border-l-transparent py-1.5 pl-2 pr-2.5">
            <span className={`min-w-0 flex-1 ${columnLabel}`}>Product</span>
            <span className={`min-w-[62px] flex-none text-right ${columnLabel}`}>
              Price
            </span>
            <span className={`min-w-[40px] flex-none text-right ${columnLabel}`}>
              Qty
            </span>
            <span aria-hidden="true" className="w-[61px] flex-none" />
            <span aria-hidden="true" className="w-11 flex-none" />
          </div>

          <div>
            {visible.map((product) => (
              <CurrentProductRow
                key={product.id}
                product={product}
                isSelected={product.id === editingId}
                onEdit={() => onEdit(product.id)}
                onIncrement={() => incrementQuantity(product.id)}
                onDecrement={() => decrementQuantity(product.id)}
              />
            ))}
          </div>

          <Pagination
            page={currentPage}
            totalPages={totalPages}
            onChange={setPage}
            label="Current products pages"
          />
        </>
      )}
    </aside>
  )
}
