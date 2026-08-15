import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useProducts } from '../../hooks/useProducts'
import { CATEGORIES } from '../../lib/categories'
import { validateProduct } from '../../lib/validateProduct'
import {
  btnDanger,
  btnPrimary,
  btnQuiet,
  fieldLabel,
  textArea,
  textInput,
} from '../../lib/styles'
import FieldError from '../shared/FieldError'
import ImageDropZone from './ImageDropZone'
import type { Product, ProductErrors, ProductField } from '../../types'

// Submit order, so the first invalid field gets focus rather than an arbitrary one.
const FIELD_ORDER: ProductField[] = ['name', 'category', 'price', 'quantity']

type Props = {
  product: Product | null
  onSaved: () => void
  onCancel: () => void
  onRemove: () => void
}

/**
 * Create and update share one form. The parent remounts this component with a
 * `key` when the bound product changes, so the draft resets without an effect
 * syncing props into state.
 */
export default function ProductForm({ product, onSaved, onCancel, onRemove }: Props) {
  const { products, addProduct, updateProduct } = useProducts()
  const isEditing = product !== null
  // Gated on the saved quantity, not the draft in the form. Typing 0 into the
  // field doesn't make a product removable; saving it does. The reducer refuses
  // the removal either way, so this just keeps the UI honest about the rule.
  const canRemove = isEditing && product.quantity === 0

  const [name, setName] = useState(product?.name ?? '')
  const [category, setCategory] = useState<string>(product?.category ?? '')
  const [description, setDescription] = useState(product?.description ?? '')
  const [price, setPrice] = useState(product ? String(product.price) : '')
  const [quantity, setQuantity] = useState(String(product?.quantity ?? 0))
  const [imageUrl, setImageUrl] = useState<string | null>(product?.imageUrl ?? null)
  const [errors, setErrors] = useState<ProductErrors>({})

  const formRef = useRef<HTMLFormElement | null>(null)
  const fieldRefs = {
    name: useRef<HTMLInputElement | null>(null),
    category: useRef<HTMLSelectElement | null>(null),
    price: useRef<HTMLInputElement | null>(null),
    quantity: useRef<HTMLInputElement | null>(null),
  }

  // Entering edit mode should land the user in the form, not leave them looking
  // at the row they clicked. I used `block: 'nearest'` deliberately: it scrolls
  // the minimum needed, so nothing moves when the form is already in view.
  useEffect(() => {
    if (!isEditing) return
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    formRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
    })
    fieldRefs.name.current?.focus({ preventScroll: true })
    // `fieldRefs` is intentionally not a dependency: the object literal is
    // rebuilt every render, but the ref objects inside it are stable.
  }, [isEditing])

  // Clearing on edit rather than re-validating on every keystroke: the message
  // disappears the moment the user acts on it, without shouting at them while
  // they are still halfway through typing a valid value.
  function clearError(field: ProductField) {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const draft = { name, category, description, price, quantity, imageUrl }
    const nextErrors = validateProduct(draft, {
      products,
      editingId: product?.id ?? null,
    })

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field])
      if (firstInvalid) fieldRefs[firstInvalid].current?.focus()
      return
    }

    if (product) {
      updateProduct(product.id, draft)
    } else {
      addProduct(draft)
    }
    onSaved()
  }

  const inputClass = (field: ProductField) =>
    `${textInput} ${errors[field] ? 'border-danger bg-danger-soft' : ''}`

  const errorProps = (field: ProductField) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `product-${field}-error` : undefined,
  })

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="w-full scroll-mt-20 rounded-card border border-line bg-surface p-8 shadow-card"
    >
      <h1 className="mb-1 text-xl font-bold tracking-[-0.01em] text-ink-950">
        {isEditing ? 'Edit product' : 'Add product'}
      </h1>
      {product && (
        <div className="mt-4 flex items-center gap-2 rounded-r border-l-2 border-accent bg-canvas px-3 py-2.5 text-[13px] text-ink-700">
          <span>Editing</span>
          <strong className="text-ink-950">{product.name}</strong>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-6">
        <ImageDropZone value={imageUrl} onChange={setImageUrl} productName={name} />

        <div className="flex flex-col gap-2">
          <label htmlFor="product-name" className={fieldLabel}>
            Product name <span className="text-danger">*</span>
          </label>
          <input
            id="product-name"
            ref={fieldRefs.name}
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              clearError('name')
            }}
            {...errorProps('name')}
            className={inputClass('name')}
          />
          {errors.name && <FieldError id="product-name-error" message={errors.name} />}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="product-category" className={fieldLabel}>
            Category <span className="text-danger">*</span>
          </label>
          <select
            id="product-category"
            ref={fieldRefs.category}
            value={category}
            onChange={(event) => {
              setCategory(event.target.value)
              clearError('category')
            }}
            {...errorProps('category')}
            className={inputClass('category')}
          >
            <option value="">Select a category…</option>
            {CATEGORIES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.category && (
            <FieldError id="product-category-error" message={errors.category} />
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="product-description" className={fieldLabel}>
            Description <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <textarea
            id="product-description"
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="What this is, and anything the next maintainer should know."
            className={`${textArea} placeholder:text-ink-300`}
          />
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-6">
          <div className="flex min-w-[150px] flex-1 flex-col gap-2">
            <label htmlFor="product-price" className={fieldLabel}>
              Price (MYR) <span className="text-danger">*</span>
            </label>
            <input
              id="product-price"
              ref={fieldRefs.price}
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={price}
              onChange={(event) => {
                setPrice(event.target.value)
                clearError('price')
              }}
              {...errorProps('price')}
              className={`${inputClass('price')} tabular-nums`}
            />
            {errors.price ? (
              <FieldError id="product-price-error" message={errors.price} />
            ) : (
              <span className="text-xs text-ink-500">Up to 2 decimals</span>
            )}
          </div>

          <div className="flex min-w-[150px] flex-1 flex-col gap-2">
            <label htmlFor="product-quantity" className={fieldLabel}>
              Quantity <span className="text-danger">*</span>
            </label>
            <input
              id="product-quantity"
              ref={fieldRefs.quantity}
              type="number"
              min="0"
              step="1"
              inputMode="numeric"
              value={quantity}
              onChange={(event) => {
                setQuantity(event.target.value)
                clearError('quantity')
              }}
              {...errorProps('quantity')}
              className={`${inputClass('quantity')} tabular-nums`}
            />
            {errors.quantity ? (
              <FieldError id="product-quantity-error" message={errors.quantity} />
            ) : (
              <span className="text-xs text-ink-500">Whole numbers, minimum 0</span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4 border-t border-line-soft pt-6">
        <button type="submit" className={btnPrimary}>
          {isEditing ? 'Save changes' : 'Add product'}
        </button>
        {isEditing && (
          <>
            <button type="button" onClick={onCancel} className={btnQuiet}>
              Cancel
            </button>
            <div className="ml-auto flex items-center gap-3">
              {!canRemove && (
                <span id="remove-hint" className="text-xs text-ink-500">
                  Quantity must be 0
                </span>
              )}
              <button
                type="button"
                onClick={onRemove}
                disabled={!canRemove}
                aria-describedby={canRemove ? undefined : 'remove-hint'}
                className={btnDanger}
              >
                Remove
              </button>
            </div>
          </>
        )}
      </div>
    </form>
  )
}
