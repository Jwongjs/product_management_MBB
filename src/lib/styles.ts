// Shared class strings for controls that repeat across views. Keeping them in
// one place stops the focus ring and button treatments from drifting apart as
// components are edited independently.

export const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

export const focusRingInset =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent'

// The primary button sits on yellow, so its ring is dark with a white offset
// rather than the yellow used everywhere else.
export const btnPrimary =
  'h-10 rounded-md bg-accent px-5 text-sm font-bold text-on-accent transition-[filter] hover:brightness-[0.94] active:brightness-[0.88] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-900 focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

export const btnSecondary =
  `h-[30px] rounded-md border border-line bg-surface px-3 text-[13px] font-semibold text-ink-900 transition-colors hover:border-line-strong hover:bg-canvas ${focusRing}`

export const btnRemove =
  `h-[30px] rounded-md border border-ink-700 bg-surface px-3 text-[13px] font-semibold text-ink-700 transition-colors hover:bg-ink-700 hover:text-white ${focusRing}`

// Destructive action: the only red control in the app, so it can't be confused
// with anything else. Outlined at rest, filled on hover: loud enough to find,
// quiet enough not to compete with the primary action beside it.
export const btnDanger =
  `h-10 rounded-md border border-danger bg-surface px-4 text-sm font-bold text-danger transition-colors hover:bg-danger hover:text-white disabled:cursor-not-allowed disabled:border-line disabled:bg-canvas disabled:text-ink-300 disabled:hover:bg-canvas disabled:hover:text-ink-300 ${focusRing}`

export const btnQuiet =
  `h-10 rounded px-2 text-sm font-semibold text-ink-500 underline underline-offset-[3px] transition-colors hover:text-ink-900 ${focusRing}`

// 30px rather than 34: table rows are scanned, and every row's height is paid
// for by every other row on screen.
export const stepperButton =
  `grid h-[30px] w-[30px] place-items-center border-0 bg-surface text-[17px] leading-none text-ink-900 transition-colors hover:bg-line-soft active:bg-line disabled:cursor-not-allowed disabled:bg-canvas disabled:text-ink-300 disabled:hover:bg-canvas ${focusRingInset}`

export const fieldLabel = 'text-[13px] font-semibold text-ink-900'

export const textInput =
  'h-10 rounded-md border border-line bg-surface px-3 text-sm text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent'

// Same treatment as textInput, minus the fixed height. `resize-y` keeps the
// field growable without letting it break the column's width.
export const textArea =
  'min-h-[76px] resize-y rounded-md border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent'

export const cardSurface =
  'rounded-card border border-line bg-surface shadow-card'
