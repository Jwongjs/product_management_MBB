import { useRef, useState } from 'react'
import type { ChangeEvent, DragEvent } from 'react'
import { initialsFor, tileColors } from '../../lib/tile'
import { btnSecondary, btnQuiet, fieldLabel } from '../../lib/styles'
import FieldError from '../shared/FieldError'

const MAX_BYTES = 5 * 1024 * 1024
const ACCEPTED = ['image/png', 'image/jpeg', 'image/webp', 'image/gif']

type Props = {
  value: string | null
  onChange: (dataUrl: string | null) => void
  productName: string
}

/**
 * The optional product image: click to browse or drag a file in.
 *
 * I read files to a data URL rather than an object URL. The image then travels
 * inside the product object and there is no `revokeObjectURL` lifecycle to get
 * wrong when a product is edited, replaced or removed. A missed revoke is a
 * leak, a premature one is a broken image. The trade is memory, which I think
 * is acceptable against a 5 MB cap in an app that already holds everything in
 * memory.
 */
export default function ImageDropZone({ value, onChange, productName }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState('')

  const tile = tileColors(productName)

  function readFile(file: File | undefined) {
    if (!file) return
    if (!ACCEPTED.includes(file.type)) {
      setError('Use a PNG, JPEG, WebP or GIF image.')
      return
    }
    if (file.size > MAX_BYTES) {
      setError('That image is over the 5 MB limit.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setError('')
      onChange(typeof reader.result === 'string' ? reader.result : null)
    }
    reader.onerror = () => setError('That image could not be read.')
    reader.readAsDataURL(file)
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    // Without preventDefault the browser navigates to the dropped file.
    event.preventDefault()
    setIsDragging(false)
    readFile(event.dataTransfer.files?.[0])
  }

  function handleSelect(event: ChangeEvent<HTMLInputElement>) {
    readFile(event.target.files?.[0])
    // Reset, so choosing the same file twice in a row still fires onChange.
    event.target.value = ''
  }

  return (
    <div className="flex flex-col gap-2">
      <span className={fieldLabel}>
        Image <span className="font-normal text-ink-500">(optional)</span>
      </span>

      <div
        onDragOver={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex items-center gap-4 rounded-md border border-dashed p-3 transition-colors ${
          isDragging ? 'border-accent bg-accent-soft' : 'border-line-strong bg-canvas-soft'
        }`}
      >
        {/* The empty state previews the tile this product would fall back to,
            so the fallback reads as a designed outcome rather than a blank box. */}
        <span
          className="grid h-14 w-14 flex-none place-items-center overflow-hidden rounded text-base font-bold"
          style={
            value
              ? undefined
              : { background: tile.background, color: tile.color }
          }
        >
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            initialsFor(productName)
          )}
        </span>

        <div className="flex min-w-0 flex-col items-start gap-1.5">
          <p className="text-[13px] leading-snug text-ink-500">
            {value
              ? 'Image attached.'
              : 'Drop an image here, or browse. A tile is generated if you skip it.'}
          </p>
          <div className="flex items-center gap-2">
            {/* A real button triggering a hidden input, so the control stays
                keyboard-operable. A styled <div> drop zone would not be. */}
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className={btnSecondary}
            >
              {value ? 'Replace' : 'Browse…'}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => {
                  setError('')
                  onChange(null)
                }}
                className={btnQuiet}
              >
                Remove image
              </button>
            )}
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED.join(',')}
          onChange={handleSelect}
          tabIndex={-1}
          className="sr-only"
        />
      </div>

      {error && <FieldError message={error} />}
    </div>
  )
}
