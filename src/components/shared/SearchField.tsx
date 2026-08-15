type Props = {
  value: string
  onChange: (value: string) => void
  /** Accessible name. There is no visible label, so this is the only one. */
  label: string
  placeholder: string
  /** Sizing for the wrapper, since the two callers want different widths. */
  className?: string
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="h-[15px] w-[15px]"
    >
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5 14 14" strokeLinecap="round" />
    </svg>
  )
}

/**
 * `type="search"` rather than `type="text"`: browsers add a clear affordance
 * and announce the role, both of which have to be rebuilt by hand otherwise.
 */
export default function SearchField({
  value,
  onChange,
  label,
  placeholder,
  className = '',
}: Props) {
  return (
    <div className={`relative ${className}`}>
      <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-300">
        <SearchIcon />
      </span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
        placeholder={placeholder}
        className="h-8 w-full rounded-md border border-line bg-canvas-soft pl-8 pr-2.5 text-[13px] text-ink-900 placeholder:text-ink-300 focus:border-ink-900 focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent"
      />
    </div>
  )
}
