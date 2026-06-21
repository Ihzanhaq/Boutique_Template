import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check, SlidersHorizontal } from 'lucide-react'
import ProductCard from '../components/ProductCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { getAllProducts, CATEGORIES } from '../data/products.js'
import { classNames } from '../lib/format.js'

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'new', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
]

const effectivePrice = (p) => p.salePrice ?? p.price

function sortProducts(list, sort) {
  const arr = [...list]
  switch (sort) {
    case 'price-asc':
      return arr.sort((a, b) => effectivePrice(a) - effectivePrice(b))
    case 'price-desc':
      return arr.sort((a, b) => effectivePrice(b) - effectivePrice(a))
    case 'rating':
      return arr.sort((a, b) => b.rating - a.rating)
    case 'new':
      return arr.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id)
    default:
      return arr.sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount)
  }
}

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'All'
  const sort = params.get('sort') || 'featured'

  const products = useMemo(() => {
    const base = category === 'All' ? getAllProducts() : getAllProducts().filter((p) => p.category === category)
    return sortProducts(base, sort)
  }, [category, sort])

  const setCategory = (c) => {
    const next = new URLSearchParams(params)
    if (c === 'All') next.delete('category')
    else next.set('category', c)
    setParams(next, { replace: true })
  }

  const setSort = (s) => {
    const next = new URLSearchParams(params)
    if (s === 'featured') next.delete('sort')
    else next.set('sort', s)
    setParams(next, { replace: true })
  }

  const chips = ['All', ...CATEGORIES]

  return (
    <div className="pt-24 lg:pt-28">
      {/* Page header */}
      <section className="container-px pb-10 pt-8">
        <Reveal>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-brand-500 dark:text-brand-300">
            The Boutique
          </p>
          <h1 className="mt-3 font-display text-4xl leading-[1.02] text-content sm:text-5xl lg:text-6xl">
            {category === 'All' ? 'Shop all pieces' : category}
          </h1>
          <p className="mt-4 max-w-xl text-muted">
            Explore the full collection—filter by category and sort to find the piece that is
            unmistakably you.
          </p>
        </Reveal>
      </section>

      {/* Filter bar */}
      <section className="sticky top-16 z-30 border-y border-line surface-overlay backdrop-blur-xl md:top-20">
        <div className="container-px flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {chips.map((c) => {
              const active = c === category
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={classNames(
                    'shrink-0 rounded-full border px-4 py-2 text-[0.78rem] uppercase tracking-[0.12em] transition-all duration-300',
                    active
                      ? 'border-ink bg-ink text-cream dark:border-cream dark:bg-cream dark:text-ink'
                      : 'border-line text-muted hover:border-content hover:text-content',
                  )}
                >
                  {c}
                </button>
              )
            })}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <label className="flex items-center gap-2 text-[0.75rem] uppercase tracking-[0.14em] text-muted">
              <SlidersHorizontal size={15} />
              Sort
            </label>
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="cursor-pointer appearance-none rounded-full border border-line surface px-5 py-2 pr-9 text-sm text-content transition-colors hover:border-content focus:border-brand-400 focus:outline-none"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted">
                ▾
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="container-px py-12 lg:py-16">
        <p className="mb-8 text-sm text-muted">
          {products.length} {products.length === 1 ? 'piece' : 'pieces'}
        </p>

        {products.length > 0 ? (
          <Reveal
            key={`${category}-${sort}`}
            stagger
            amount={0.06}
            y={36}
            className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4"
          >
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Reveal>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-line py-24 text-center">
            <Check size={28} className="text-muted" />
            <p className="text-muted">No pieces found in this category.</p>
            <button
              type="button"
              onClick={() => setCategory('All')}
              className="link-underline text-sm uppercase tracking-[0.14em] text-content"
            >
              View all pieces
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
