import { focusRing } from '../lib/styles'
import type { View } from '../types'

const VIEWS: { id: View; label: string }[] = [
  { id: 'products', label: 'Products' },
  { id: 'maintenance', label: 'Maintenance' },
]

type Props = {
  view: View
  onChangeView: (view: View) => void
}

export default function AppHeader({ view, onChangeView }: Props) {
  return (
    // Three tracks with equal outer columns, so the nav is centred against the
    // header rather than against whatever is left after the logo.
    <header className="sticky top-0 z-20 grid h-15 grid-cols-[1fr_auto_1fr] items-center gap-4 border-b border-line bg-surface px-6">
      <div className="flex min-w-0 items-center">
        {/* The asset is a square canvas with the lockup banded across the
            middle and empty margins above and below, so it is cropped with
            object-cover rather than scaled by height. At h-9 uncropped, the
            band itself would render about 9px tall. */}
        <img
          src="/maybank-logo.png"
          alt="Maybank"
          width={128}
          height={36}
          className="h-9 w-32 flex-none object-cover object-center"
        />
      </div>

      <nav className="flex h-full items-stretch justify-center gap-1">
        {VIEWS.map(({ id, label }) => {
          const isActive = view === id
          return (
            <button
              key={id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onChangeView(id)}
              className={`px-4 text-sm transition-colors ${focusRing} ${
                isActive
                  ? 'font-bold text-ink-950 shadow-[inset_0_-3px_0_var(--color-accent)]'
                  : 'font-medium text-ink-500 hover:text-ink-900'
              }`}
            >
              {label}
            </button>
          )
        })}
      </nav>

      {/* Balances the grid so the nav sits on the header's centre line. */}
      <span aria-hidden="true" />
    </header>
  )
}
