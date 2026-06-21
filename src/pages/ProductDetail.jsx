import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ShoppingBag, Heart, Check, Minus, Plus, Truck, RefreshCw, ShieldCheck, ChevronRight } from 'lucide-react'
import Img from '../components/Img.jsx'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import RatingStars from '../components/RatingStars.jsx'
import ProductCard from '../components/ProductCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import NotFound from './NotFound.jsx'
import { useCart } from '../context/CartContext.jsx'
import { getProductById, getRelatedProducts } from '../data/products.js'
import { gsap, prefersReducedMotion } from '../lib/animations.js'
import { formatPrice, classNames } from '../lib/format.js'
import { CATEGORY_KEYWORDS } from '../lib/images.js'

export default function ProductDetail() {
  const { id } = useParams()
  const product = getProductById(id)

  if (!product) return <NotFound />
  return <ProductView key={product.id} product={product} />
}

function ProductView({ product }) {
  const { addItem } = useCart()
  const related = useMemo(() => getRelatedProducts(product, 4), [product])
  const fallbackKw = CATEGORY_KEYWORDS[product.category] || 'fashion'

  const [activeImage, setActiveImage] = useState(0)
  const [size, setSize] = useState(product.sizes[0])
  const [color, setColor] = useState(product.colors[0]?.name)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [liked, setLiked] = useState(false)

  const pageRef = useRef(null)
  const mainImgRef = useRef(null)

  // Intro reveal on mount
  useLayoutEffect(() => {
    const el = pageRef.current
    if (!el) return undefined
    const gallery = el.querySelector('[data-pd="gallery"]')
    const info = el.querySelectorAll('[data-pd="info"] > *')
    if (prefersReducedMotion()) {
      gsap.set([gallery, ...info], { opacity: 1, clearProps: 'all' })
      return undefined
    }
    const ctx = gsap.context(() => {
      gsap.from(gallery, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'power3.out' })
      gsap.from(info, { y: 26, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', delay: 0.15 })
    }, el)
    return () => ctx.revert()
  }, [])

  // Crossfade when switching gallery image
  useEffect(() => {
    if (!mainImgRef.current || prefersReducedMotion()) return
    gsap.fromTo(mainImgRef.current, { opacity: 0.35, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' })
  }, [activeImage])

  const handleAdd = () => {
    addItem(product, { size, color, quantity: qty })
    setAdded(true)
  }

  useEffect(() => {
    if (!added) return undefined
    const t = setTimeout(() => setAdded(false), 2200)
    return () => clearTimeout(t)
  }, [added])

  return (
    <div ref={pageRef} className="pt-24 lg:pt-28">
      {/* Breadcrumb */}
      <nav className="container-px flex items-center gap-2 py-6 text-xs uppercase tracking-[0.14em] text-muted">
        <Link to="/" className="hover:text-content">Home</Link>
        <ChevronRight size={13} />
        <Link to="/shop" className="hover:text-content">Shop</Link>
        <ChevronRight size={13} />
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-content">
          {product.category}
        </Link>
      </nav>

      <section className="container-px grid gap-10 pb-16 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div data-pd="gallery" className="flex flex-col gap-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl surface-elevated">
            <Img
              key={activeImage}
              innerRef={mainImgRef}
              src={product.images[activeImage]}
              alt={product.name}
              loading="eager"
              fallbackKeywords={fallbackKw}
              fallbackSize={{ w: 900, h: 1100 }}
              className="h-full w-full object-cover"
            />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-ink/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-cream">
                {product.badge}
              </span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-3">
            {product.images.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImage(i)}
                className={classNames(
                  'relative aspect-square overflow-hidden rounded-xl border-2 transition-all duration-300',
                  i === activeImage ? 'border-ink dark:border-cream' : 'border-transparent opacity-70 hover:opacity-100',
                )}
              >
                <Img
                  src={img}
                  alt={`${product.name} view ${i + 1}`}
                  fallbackKeywords={fallbackKw}
                  fallbackSize={{ w: 200, h: 200 }}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div data-pd="info" className="flex flex-col">
          <p className="text-[0.7rem] uppercase tracking-[0.2em] text-brand-500 dark:text-brand-300">
            {product.category} · {product.gender}
          </p>
          <h1 className="mt-3 font-display text-4xl leading-[1.05] text-content sm:text-5xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-4">
            <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
          </div>

          <div className="mt-6 flex items-end gap-3">
            {product.onSale ? (
              <>
                <span className="font-display text-3xl text-brand-600 dark:text-brand-300">
                  {formatPrice(product.salePrice)}
                </span>
                <span className="pb-1 text-lg text-muted line-through">{formatPrice(product.price)}</span>
                <span className="mb-1 rounded-full bg-brand-100 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-brand-700 dark:bg-brand-900/50 dark:text-brand-200">
                  Save {Math.round(product.discountPercentage)}%
                </span>
              </>
            ) : (
              <span className="font-display text-3xl text-content">{formatPrice(product.price)}</span>
            )}
          </div>

          <p className="mt-6 max-w-lg leading-relaxed text-muted">{product.description}</p>

          {/* Colors */}
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[0.75rem] uppercase tracking-[0.16em] text-content">Colour</span>
              <span className="text-sm text-muted">{color}</span>
            </div>
            <div className="flex items-center gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColor(c.name)}
                  aria-label={c.name}
                  title={c.name}
                  className={classNames(
                    'relative h-9 w-9 rounded-full transition-transform duration-300 hover:scale-110',
                    color === c.name && 'ring-2 ring-offset-2 ring-offset-[rgb(var(--surface))] ring-ink dark:ring-cream',
                  )}
                  style={{ backgroundColor: c.hex, border: '1px solid rgb(var(--line))' }}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          {!(product.sizes.length === 1 && product.sizes[0] === 'One Size') && (
            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[0.75rem] uppercase tracking-[0.16em] text-content">Size</span>
                <button type="button" className="link-underline text-sm text-muted hover:text-content">
                  Size guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={classNames(
                      'min-w-12 rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-300',
                      size === s
                        ? 'border-ink bg-ink text-cream dark:border-cream dark:bg-cream dark:text-ink'
                        : 'border-line text-content hover:border-content',
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + actions */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center justify-between rounded-full border border-line px-2 sm:w-36">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="grid h-11 w-11 place-items-center rounded-full text-content transition-colors hover:bg-brand-100/60 dark:hover:bg-clay-800/60"
              >
                <Minus size={16} />
              </button>
              <span className="min-w-6 text-center font-medium text-content">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(product.stock || 10, q + 1))}
                aria-label="Increase quantity"
                className="grid h-11 w-11 place-items-center rounded-full text-content transition-colors hover:bg-brand-100/60 dark:hover:bg-clay-800/60"
              >
                <Plus size={16} />
              </button>
            </div>

            <Button
              type="button"
              size="lg"
              onClick={handleAdd}
              className={classNames('flex-1', added && 'bg-brand-600 text-white dark:bg-brand-500 dark:text-white')}
            >
              {added ? (
                <>
                  <Check size={16} /> Added to bag
                </>
              ) : (
                <>
                  <ShoppingBag size={16} /> Add to bag — {formatPrice((product.salePrice ?? product.price) * qty)}
                </>
              )}
            </Button>

            <button
              type="button"
              onClick={() => setLiked((v) => !v)}
              aria-label="Add to wishlist"
              aria-pressed={liked}
              className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border border-line text-content transition-colors hover:border-content"
            >
              <Heart size={18} className={liked ? 'fill-brand-500 text-brand-500' : ''} />
            </button>
          </div>

          <p className="mt-4 text-sm text-muted">
            {product.inStock ? (
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500" /> In stock — ships within 1-2 days
              </span>
            ) : (
              <span className="text-brand-600">Currently out of stock</span>
            )}
          </p>

          {/* Assurances */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { Icon: Truck, label: 'Free shipping over Rs 150' },
              { Icon: RefreshCw, label: '30-day easy returns' },
              { Icon: ShieldCheck, label: 'Secure checkout' },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 rounded-2xl border border-line surface-elevated px-4 py-3">
                <Icon size={18} className="shrink-0 text-brand-500 dark:text-brand-300" />
                <span className="text-xs text-muted">{label}</span>
              </div>
            ))}
          </div>

          {/* Accordions */}
          <div className="mt-8 divide-y divide-[rgb(var(--line))] border-y border-line">
            <Accordion title="Details & fit" defaultOpen>
              <p>
                {product.description} Cut for a contemporary silhouette and finished with considered
                detailing. Model is 5&apos;9&quot; and wears a size {product.sizes[0]}.
              </p>
            </Accordion>
            <Accordion title="Materials & care">
              <p>
                Made from responsibly sourced natural fibres. Dry clean or gentle cold wash. Reshape
                and dry flat away from direct heat to preserve the finish.
              </p>
            </Accordion>
            <Accordion title="Shipping & returns">
              <p>
                Complimentary express shipping on orders over Rs 150. Enjoy 30 days to return unworn
                items with tags attached for a full refund.
              </p>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="container-px py-16 lg:py-24">
          <SectionHeading eyebrow="You may also like" title="Complete the look" className="mb-12" />
          <Reveal stagger amount={0.08} className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Reveal>
        </section>
      )}
    </div>
  )
}

function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-display text-lg text-content">{title}</span>
        <Plus
          size={18}
          className={classNames('text-muted transition-transform duration-300', open && 'rotate-45')}
        />
      </button>
      <div
        className={classNames(
          'grid overflow-hidden text-sm leading-relaxed text-muted transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
          open ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="min-h-0">{children}</div>
      </div>
    </div>
  )
}
