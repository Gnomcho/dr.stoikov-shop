import { buildProductSelectionSearchParams, canAddToCart, type SelectedOption } from '@shopify/hydrogen'
import { cn } from 'cn'
import { Minus, Plus } from 'lucide-react'
import { useMemo, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { useCartDrawer } from '~/components/cart/cart-drawer-context'
import { buttonVariants } from '~/components/ui/button'
import { useProductForm } from '~/lib/product'
import { Price } from './price'

type ProductData = Parameters<typeof canAddToCart>[0] & Parameters<typeof variantUrl>[0]

const MAX_QUANTITY = 99

const actionClass = 'h-[50px] flex-1 font-serif text-sm font-semibold tracking-[2px] uppercase'

export function variantUrl(
  product: { handle: string; options: { name: string }[] },
  selectedOptions: SelectedOption[],
  handle = product.handle,
  base = new URLSearchParams(),
) {
  const query = buildProductSelectionSearchParams({
    selectedOptions,
    optionNames: product.options.map(({ name }) => name),
    base,
  }).toString()
  return `/products/${handle}${query ? `?${query}` : ''}`
}

// A modified or non-primary click belongs to the browser (new tab, new window).
function isPlainClick(event: MouseEvent<HTMLAnchorElement>) {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.shiftKey
  )
}

function VariantOptions({ product }: { product: ProductData }) {
  const { options, register } = useProductForm()
  const location = useLocation()
  const baseParams = useMemo(() => new URLSearchParams(location.search), [location.search])

  // Shopify gives every product a "Title" option; a product with one value has no choice to make.
  const choices = options.filter((option) => option.values.length > 1)
  if (choices.length === 0) return null

  return (
    <div className="mb-6 flex flex-col gap-4">
      {choices.map((option) => (
        <fieldset key={option.name}>
          <legend className="mb-3 font-serif text-sm font-semibold tracking-[1.5px] uppercase">
            {option.name}
          </legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const registered = register('optionValue', {
                optionName: option.name,
                value: value.name,
              })
              const isCrossProduct = value.handle !== product.handle
              const pillClass = cn(
                'border px-4 py-2 text-sm transition-colors',
                value.selected && 'border-gold bg-gold/10',
                !value.available && 'line-through opacity-50',
              )

              if (!isCrossProduct && !value.exists) {
                return (
                  <button key={value.name} type="button" disabled className={pillClass}>
                    {value.name}
                  </button>
                )
              }

              return (
                <Link
                  key={value.name}
                  to={variantUrl(product, value.selectedOptions, value.handle, baseParams)}
                  replace={!isCrossProduct}
                  preventScrollReset
                  aria-current={value.selected ? 'true' : undefined}
                  className={pillClass}
                  onClick={
                    isCrossProduct
                      ? undefined
                      : (event) => {
                          if (!isPlainClick(event)) return
                          registered.onClick()
                          // onSelect has already navigated; a second navigation would refetch
                          // the loader that a resolved selection just skipped.
                          event.preventDefault()
                        }
                  }
                >
                  {value.name}
                </Link>
              )
            })}
          </div>
        </fieldset>
      ))}
    </div>
  )
}

function FormErrors() {
  const { errors } = useProductForm()
  const messages = [...errors.userErrors, ...errors.warnings, ...errors.networkErrors]
  if (messages.length === 0) return null

  return (
    <div role="alert" className="mb-5 flex flex-col gap-1 text-sm text-destructive">
      {messages.map(({ message }) => (
        <p key={message}>{message}</p>
      ))}
    </div>
  )
}

/** Price, option and quantity selection, and the add-to-cart and buy-now actions. */
export function ProductPurchase({ product }: { product: ProductData }) {
  const { options, register, formProps, pending, selectedVariant } = useProductForm()
  const { setOpen } = useCartDrawer()
  const [quantity, setQuantity] = useState(1)

  const canAdd = canAddToCart(product, options)
  const price = selectedVariant?.price
  const clamp = (value: number) => Math.min(MAX_QUANTITY, Math.max(1, value))

  return (
    <div>
      {price && (
        <Price
          price={price}
          compareAtPrice={selectedVariant.compareAtPrice}
          className="mb-8 font-serif text-2xl font-medium"
        />
      )}

      <VariantOptions product={product} />

      <form {...formProps({ afterSubmit: () => setOpen(true) })}>
        <input type="hidden" {...register('merchandiseId', {})} />
        <div className="mb-5 flex gap-5">
          <div className="flex h-[50px] w-[120px] items-center border border-foreground">
            <button
              type="button"
              aria-label="Намали количеството"
              onClick={() => setQuantity(clamp(quantity - 1))}
              className="flex h-full w-9 shrink-0 items-center justify-center"
            >
              <Minus aria-hidden className="size-4" />
            </button>
            <input
              type="number"
              aria-label="Количество"
              {...register('quantity', { value: quantity })}
              min={1}
              max={MAX_QUANTITY}
              onChange={(event) =>
                setQuantity(clamp(Number.parseInt(event.currentTarget.value, 10) || 1))
              }
              className="w-full min-w-0 flex-1 appearance-none bg-transparent text-center [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <button
              type="button"
              aria-label="Увеличи количеството"
              onClick={() => setQuantity(clamp(quantity + 1))}
              className="flex h-full w-9 shrink-0 items-center justify-center"
            >
              <Plus aria-hidden className="size-4" />
            </button>
          </div>
          <button
            {...register('addToCart', {})}
            disabled={!canAdd || pending}
            className={cn(
              buttonVariants(),
              actionClass,
              'border-foreground hover:bg-background hover:text-foreground',
            )}
          >
            {canAdd ? 'Добави в количката' : 'Изчерпано'}
          </button>
        </div>
      </form>

      <FormErrors />

      {canAdd && selectedVariant && (
        <form method="post" action="/buy-now">
          <input type="hidden" name="merchandiseId" value={selectedVariant.id} />
          <input type="hidden" name="quantity" value={quantity} />
          <button
            type="submit"
            className={cn(
              buttonVariants({ variant: 'outline' }),
              actionClass,
              'flex w-full border-foreground hover:bg-foreground hover:text-background',
            )}
          >
            Купи сега
          </button>
        </form>
      )}
    </div>
  )
}
