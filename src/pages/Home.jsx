import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Truck, RefreshCw, Leaf, ShieldCheck, Star, Quote } from 'lucide-react'
import Button from '../components/Button.jsx'
import Img from '../components/Img.jsx'
import Reveal from '../components/Reveal.jsx'
import Marquee from '../components/Marquee.jsx'
import ProductCard from '../components/ProductCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { useParallax } from '../hooks/useGsapReveal.js'
import { gsap, prefersReducedMotion } from '../lib/animations.js'
import { getNewArrivals, getBestSellers } from '../data/products.js'
import { HERO, EDITORIAL, CTA_BG, lifestyle, TESTIMONIAL_AVATARS } from '../lib/images.js'
import { classNames } from '../lib/format.js'

const HERO_LINES = ['Quiet luxury', 'for the considered', 'wardrobe.']

const COLLECTIONS = [
  { category: 'Dresses', label: 'Dresses & Gowns', kw: 'dress,fashion', lock: 201, span: 'lg:row-span-2' },
  { category: 'Bags', label: 'Leather Bags', kw: 'handbag,leather', lock: 202, span: '' },
  { category: 'Jewelry', label: 'Fine Jewelry', kw: 'jewelry,gold', lock: 203, span: '' },
  { category: 'Shoes', label: 'Footwear', kw: 'heels,shoes', lock: 204, span: 'lg:col-span-2' },
]

const VALUES = [
  { Icon: Truck, title: 'Complimentary shipping', text: 'On every order over Rs 150, worldwide.' },
  { Icon: RefreshCw, title: '30-day returns', text: 'Easy, no-questions-asked exchanges.' },
  { Icon: Leaf, title: 'Consciously made', text: 'Natural fibres and ethical ateliers.' },
  { Icon: ShieldCheck, title: 'Secure checkout', text: 'Encrypted payments you can trust.' },
]

const TESTIMONIALS = [
  {
    quote:
      'Every piece feels considered—from the weight of the fabric to the finish of the buttons. Lumiere has quietly become my entire wardrobe.',
    name: 'Beatrice Gordon',
    role: 'Creative Director',
  },
  {
    quote:
      'The fit is immaculate and the materials are honest. It is rare to find a boutique that gets both the craft and the experience right.',
    name: 'Marcus Laurent',
    role: 'Architect',
  },
  {
    quote:
      'I came for a single dress and stayed for the philosophy. Timeless, tactile, and beautifully packaged every single time.',
    name: 'Saanvi Kapoor',
    role: 'Editor, Mode Journal',
  },
]

const STATS = [
  { value: '12+', label: 'Years of craft' },
  { value: '180+', label: 'Curated labels' },
  { value: '4.9', label: 'Average rating' },
  { value: '60k', label: 'Happy clients' },
]

export default function Home() {
  const newArrivals = getNewArrivals(8)
  const bestSellers = getBestSellers(4)

  return (
    <>
      <Hero />

      <Marquee
        className="border-y border-line py-4 text-sm uppercase tracking-[0.22em] text-content"
        items={[
          'New Season Arrivals',
          'Ethically Crafted',
          'Complimentary Shipping Over Rs 150',
          'Made To Last',
          'Members Get Early Access',
        ]}
      />

      <Collections />

      {/* New arrivals */}
      <section className="container-px py-20 lg:py-28">
        <SectionHeading
          eyebrow="Just In"
          title="New arrivals"
          description="The latest additions to the atelier—fresh silhouettes and seasonal staples."
          actionLabel="View all"
          actionTo="/shop"
          className="mb-12"
        />
        <Reveal stagger amount={0.08} className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Reveal>
      </section>

      <Editorial />

      {/* Values */}
      <section className="container-px py-8">
        <Reveal
          stagger
          amount={0.08}
          className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
        >
          {VALUES.map(({ Icon, title, text }) => (
            <div key={title} className="surface flex flex-col gap-3 p-8">
              <Icon size={24} className="text-brand-500 dark:text-brand-300" />
              <h3 className="font-display text-xl text-content">{title}</h3>
              <p className="text-sm text-muted">{text}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Most loved */}
      <section className="container-px py-20 lg:py-28">
        <SectionHeading
          eyebrow="Most Loved"
          title="Boutique bestsellers"
          description="The pieces our clients keep coming back for."
          actionLabel="Shop bestsellers"
          actionTo="/shop?sort=rating"
          className="mb-12"
        />
        <Reveal stagger amount={0.08} className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Reveal>
      </section>

      <Testimonials />
      <Newsletter />
    </>
  )
}

/* ----------------------------- Hero ----------------------------- */

function Hero() {
  const heroImg = useParallax({ amount: 14, scale: 1.18 })
  const introRef = useIntroTimeline()

  return (
    <section
      ref={introRef}
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      {/* soft backdrop accents */}
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-900/30" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-clay-200/40 blur-3xl dark:bg-clay-800/30" />

      <div className="container-px grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p data-hero="eyebrow" className="mb-6 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-brand-500 dark:text-brand-300">
            Autumn / Winter 2026
          </p>
          <h1 className="font-display text-5xl font-medium leading-[0.98] text-content sm:text-6xl lg:text-7xl">
            {HERO_LINES.map((line, i) => (
              <span key={i} className="block overflow-hidden py-[0.05em]">
                <span data-hero="line" className="block">
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p data-hero="text" className="mt-7 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Curated apparel and accessories—crafted from natural materials and designed to live in
            your wardrobe far beyond a single season.
          </p>
          <div data-hero="cta" className="mt-9 flex flex-wrap items-center gap-4">
            <Button to="/shop" size="lg">
              Shop the collection
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button to="/shop?category=Dresses" variant="outline" size="lg">
              Explore dresses
            </Button>
          </div>

          <div data-hero="stats" className="mt-12 flex items-center gap-8">
            <div className="flex -space-x-3">
              {TESTIMONIAL_AVATARS.map((src, i) => (
                <Img
                  key={i}
                  src={src}
                  alt="Happy client"
                  fallbackKeywords="portrait,face"
                  fallbackSize={{ w: 80, h: 80 }}
                  className="h-10 w-10 rounded-full border-2 border-[rgb(var(--surface))] object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className="fill-brand-400 text-brand-400" />
                ))}
              </div>
              <p className="mt-1 text-sm text-muted">Loved by 60,000+ clients</p>
            </div>
          </div>
        </div>

        {/* Hero imagery */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              data-hero="image"
              className="relative aspect-4/5 overflow-hidden rounded-4xl surface-elevated"
            >
              <img
                ref={heroImg}
                src={HERO.primary}
                alt="Model wearing the new season collection"
                loading="eager"
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = HERO.tertiary
                }}
                className="h-full w-full object-cover"
              />
            </div>

            <div
              data-hero="image2"
              className="absolute -bottom-8 -left-6 hidden w-40 overflow-hidden rounded-2xl border-4 border-[rgb(var(--surface))] shadow-2xl sm:block lg:w-48"
            >
              <Img
                src={HERO.secondary}
                alt="Detail of seasonal accessories"
                fallbackKeywords="fashion,accessories"
                fallbackSize={{ w: 400, h: 500 }}
                className="aspect-4/5 h-full w-full object-cover"
              />
            </div>

            <div
              data-hero="chip"
              className="absolute -right-4 top-8 flex items-center gap-3 rounded-2xl surface px-4 py-3 shadow-xl"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500 text-white">
                <Leaf size={16} />
              </span>
              <div className="pr-1">
                <p className="text-xs font-semibold text-content">Consciously made</p>
                <p className="text-[0.7rem] text-muted">Natural fibres</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* --------------------------- Collections --------------------------- */

function Collections() {
  return (
    <section className="container-px py-20 lg:py-28">
      <SectionHeading
        eyebrow="Collections"
        title="Shop by category"
        description="From investment outerwear to everyday essentials—find your next signature piece."
        actionLabel="Browse everything"
        actionTo="/shop"
        className="mb-12"
      />
      <Reveal
        stagger
        amount={0.1}
        className="grid auto-rows-[220px] grid-cols-2 gap-4 sm:auto-rows-[260px] lg:grid-cols-3 lg:auto-rows-[280px]"
      >
        {COLLECTIONS.map((c) => (
          <Link
            key={c.category}
            to={`/shop?category=${encodeURIComponent(c.category)}`}
            className={classNames(
              'group/col relative overflow-hidden rounded-3xl surface-elevated',
              c.span,
            )}
          >
            <Img
              src={lifestyle(c.kw, { w: 800, h: 900, lock: c.lock })}
              alt={c.label}
              fallbackKeywords={c.kw}
              fallbackSize={{ w: 800, h: 900 }}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1200 ease-smooth group-hover/col:scale-110"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-ink/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
              <div>
                <p className="text-[0.7rem] uppercase tracking-[0.2em] text-cream/70">Collection</p>
                <h3 className="mt-1 font-display text-2xl text-cream">{c.label}</h3>
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream/90 text-ink transition-transform duration-300 group-hover/col:rotate-45">
                <ArrowRight size={18} />
              </span>
            </div>
          </Link>
        ))}
      </Reveal>
    </section>
  )
}

/* ---------------------------- Editorial ---------------------------- */

function Editorial() {
  const imgRef = useParallax({ amount: 16, scale: 1.2 })
  return (
    <section id="atelier" className="relative overflow-hidden py-20 lg:py-28">
      <div className="container-px grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-brand-500 dark:text-brand-300">
            The Atelier
          </p>
          <h2 className="font-display text-3xl leading-[1.05] text-content sm:text-4xl lg:text-5xl">
            Designed slowly, <br /> made to be kept.
          </h2>
          <p className="mt-5 max-w-lg text-muted">
            We partner with family-run ateliers who share our belief that clothing should be made
            with patience. Every garment is cut from natural materials, finished by hand, and built
            to be worn for years—not weeks.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl text-content sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">{s.label}</p>
              </div>
            ))}
          </div>
          <Button to="/shop" variant="outline" className="mt-10">
            Discover the craft
          </Button>
        </Reveal>

        <div className="order-1 lg:order-2">
          <div className="relative aspect-4/5 overflow-hidden rounded-4xl surface-elevated lg:aspect-5/6">
            <img
              ref={imgRef}
              src={EDITORIAL.atelier}
              alt="Inside the Lumiere atelier"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* --------------------------- Testimonials --------------------------- */

function Testimonials() {
  return (
    <section className="container-px py-20 lg:py-28">
      <SectionHeading
        eyebrow="Kind Words"
        title="Loved by the well-dressed"
        align="center"
        className="mb-14"
      />
      <Reveal stagger amount={0.12} className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.name}
            className="flex flex-col gap-5 rounded-3xl border border-line surface-elevated p-8"
          >
            <Quote size={28} className="text-brand-400" />
            <blockquote className="text-content/90 leading-relaxed">{t.quote}</blockquote>
            <figcaption className="mt-auto flex items-center gap-3 pt-4">
              <Img
                src={TESTIMONIAL_AVATARS[i % TESTIMONIAL_AVATARS.length]}
                alt={t.name}
                fallbackKeywords="portrait,face"
                fallbackSize={{ w: 96, h: 96 }}
                className="h-11 w-11 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-content">{t.name}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-muted">{t.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </Reveal>
    </section>
  )
}

/* ---------------------------- Newsletter ---------------------------- */

function Newsletter() {
  const bgRef = useParallax({ amount: 18, scale: 1.25 })
  return (
    <section className="container-px pb-24 pt-4">
      <div className="relative overflow-hidden rounded-[2.5rem]">
        <img
          ref={bgRef}
          src={CTA_BG}
          alt="Lumiere boutique interior"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <Reveal className="relative px-6 py-20 text-center text-cream sm:px-10 lg:py-28">
          <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-brand-300">
            Become a member
          </p>
          <h2 className="mx-auto max-w-3xl font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            Early access to new arrivals & private sales.
          </h2>
          <form
            className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="w-full rounded-full border border-cream/30 bg-cream/10 px-6 py-4 text-sm text-cream placeholder:text-cream/50 backdrop-blur focus:border-brand-300 focus:outline-none"
            />
            <Button type="submit" variant="brand" size="lg" className="shrink-0">
              Subscribe
            </Button>
          </form>
          <p className="mt-4 text-xs text-cream/60">
            By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* --------------------- hero intro timeline hook --------------------- */

function useIntroTimeline() {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const lines = el.querySelectorAll('[data-hero="line"]')
    const fadeUp = el.querySelectorAll('[data-hero="eyebrow"], [data-hero="text"], [data-hero="cta"], [data-hero="stats"]')
    const image = el.querySelector('[data-hero="image"]')
    const image2 = el.querySelector('[data-hero="image2"]')
    const chip = el.querySelector('[data-hero="chip"]')

    if (prefersReducedMotion()) {
      gsap.set([...lines, ...fadeUp, image, image2, chip], { clearProps: 'all', opacity: 1, y: 0 })
      return undefined
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from(lines, { yPercent: 115, duration: 1.05, stagger: 0.12 })
        .from(fadeUp, { y: 26, opacity: 0, duration: 0.8, stagger: 0.12 }, '-=0.6')
        .from(image, { clipPath: 'inset(100% 0 0 0)', scale: 1.1, duration: 1.1 }, '-=1.1')
        .from(image2, { y: 40, opacity: 0, duration: 0.7 }, '-=0.5')
        .from(chip, { x: 30, opacity: 0, duration: 0.7 }, '-=0.6')
    }, el)
    return () => ctx.revert()
  }, [])
  return ref
}
