import catalog from './catalog.json'

/**
 * Product data layer.
 * Source: DummyJSON fashion catalog (real product imagery on a stable CDN),
 * enriched here with boutique-style attributes (sizes, color swatches,
 * sale pricing, ratings, and badges) used across the UI.
 */

const APPAREL = new Set(['Dresses', 'Tops'])
const FOOTWEAR = new Set(['Shoes'])

const APPAREL_SIZES = ['XS', 'S', 'M', 'L', 'XL']
const SHOE_SIZES = ['6', '7', '8', '9', '10', '11']

const SWATCHES = {
  black: '#1c1c1c',
  white: '#f4f1ec',
  ivory: '#efe9dd',
  cream: '#e7dcc6',
  charcoal: '#3a3a3a',
  grey: '#8a8a8a',
  gray: '#8a8a8a',
  camel: '#c19a6b',
  tan: '#b08d57',
  brown: '#6b4a2b',
  red: '#9b2d20',
  burgundy: '#5e2129',
  navy: '#27374d',
  blue: '#3b5b7a',
  green: '#4a5d43',
  olive: '#6b6741',
  pink: '#d8a7b1',
  beige: '#d8c4a8',
  gold: '#c9a227',
  silver: '#bfc1c2',
  purple: '#5b4b6e',
  orange: '#c06a32',
  yellow: '#d6b24a',
}

const DEFAULT_PALETTE = [
  ['Charcoal', SWATCHES.charcoal],
  ['Camel', SWATCHES.camel],
  ['Ivory', SWATCHES.ivory],
]

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)

function deriveColors(product) {
  const haystack = `${product.title} ${(product.tags || []).join(' ')} ${product.description}`.toLowerCase()
  const found = []
  for (const name of Object.keys(SWATCHES)) {
    if (haystack.includes(name) && !found.some((c) => c.name.toLowerCase() === name)) {
      found.push({ name: cap(name), hex: SWATCHES[name] })
    }
    if (found.length >= 4) break
  }
  if (found.length === 0) return DEFAULT_PALETTE.map(([name, hex]) => ({ name, hex }))
  // Always offer at least two choices for a richer selector
  if (found.length === 1) found.push({ name: 'Ivory', hex: SWATCHES.ivory })
  return found
}

function deriveSizes(category) {
  if (APPAREL.has(category)) return APPAREL_SIZES
  if (FOOTWEAR.has(category)) return SHOE_SIZES
  return ['One Size']
}

function round2(n) {
  return Math.round(n * 100) / 100
}

const products = catalog.map((p) => {
  const onSale = p.discountPercentage >= 14
  const salePrice = onSale ? round2(p.price * (1 - p.discountPercentage / 100)) : null
  const bestseller = p.rating >= 4.4
  const isNew = p.id % 5 === 0 || p.id % 7 === 0
  const reviewCount = 18 + ((p.id * 13) % 240)

  let badge = null
  if (onSale) badge = 'Sale'
  else if (isNew) badge = 'New'
  else if (bestseller) badge = 'Bestseller'

  const images = p.images && p.images.length ? p.images : [p.thumbnail]

  return {
    id: p.id,
    name: p.title,
    price: p.price,
    salePrice,
    onSale,
    discountPercentage: p.discountPercentage,
    category: p.category,
    gender: p.gender,
    description: p.description,
    tags: p.tags || [],
    rating: p.rating,
    reviewCount,
    stock: p.stock,
    inStock: p.stock > 0,
    thumbnail: p.thumbnail,
    images,
    sizes: deriveSizes(p.category),
    colors: deriveColors(p),
    badge,
    isNew,
    bestseller,
  }
})

export const CATEGORIES = Array.from(new Set(products.map((p) => p.category))).sort()

export const PRICE_BOUNDS = products.reduce(
  (acc, p) => ({
    min: Math.min(acc.min, p.salePrice ?? p.price),
    max: Math.max(acc.max, p.price),
  }),
  { min: Infinity, max: 0 },
)

export function getAllProducts() {
  return products
}

export function getProductById(id) {
  return products.find((p) => String(p.id) === String(id)) || null
}

export function getProductsByCategory(category) {
  if (!category || category === 'All') return products
  return products.filter((p) => p.category === category)
}

export function getRelatedProducts(product, limit = 4) {
  if (!product) return []
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, limit)
}

export function getNewArrivals(limit = 8) {
  return [...products].filter((p) => p.isNew).concat(products).slice(0, limit)
}

export function getBestSellers(limit = 8) {
  return [...products].sort((a, b) => b.rating - a.rating).slice(0, limit)
}

export function getFeatured(limit = 6) {
  return [...products].sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount).slice(0, limit)
}

export default products
