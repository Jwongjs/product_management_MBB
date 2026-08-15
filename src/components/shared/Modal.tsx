import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

const FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

type Props = {
  /** id of the element naming the dialog, for aria-labelledby. */
  labelledBy: string
  onClose: () => void
  /** Tailwind max-width for the panel. */
  widthClass?: string
  children: ReactNode
}

/**
 * The modal shell: scrim, focus trap, Escape, focus restore.
 *
 * Extracted because those four behaviours are the part that is easy to get
 * wrong and tedious to get right, and there are now two dialogs. Each dialog
 * supplies only its own content.
 */
export default function Modal({
  labelledBy,
  onClose,
  widthClass = 'max-w-[420px]',
  children,
}: Props) {
  const panelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    // Captured before the dialog steals focus, so it can be handed back on
    // close. Otherwise dismissing drops focus onto <body> and a keyboard user
    // restarts from the top of the page.
    const previouslyFocused = document.activeElement as HTMLElement | null

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      // A modal that Tab can walk out of is only visually modal: the page
      // behind stays reachable, and it is invisible that focus has left.
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE)
      if (!focusable || focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('keydown', handleKey)
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <div
      // Only a press that starts and ends on the scrim itself dismisses. A
      // drag that begins inside the panel and releases outside it is not a
      // click on the backdrop, and shouldn't be treated as one.
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="fixed inset-0 z-40 grid place-items-center overflow-y-auto bg-ink-950/40 p-6"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`w-full ${widthClass} rounded-card bg-surface shadow-dialog`}
      >
        {children}
      </div>
    </div>
  )
}
