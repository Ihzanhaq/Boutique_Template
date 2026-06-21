/**
 * Imagery helpers.
 *
 * - Product photos come from the DummyJSON CDN (real fashion product shots).
 * - Hero / editorial hero imagery uses verified Unsplash photo URLs so the
 *   large feature sections stay fashion-specific and never rotate into
 *   unrelated keyword matches.
 * - Smaller lifestyle placeholders still use LoremFlickr with a `lock` value
 *   to keep those secondary slots visually stable between reloads.
 */

const FLICKR = "https://loremflickr.com";

export function lifestyle(keywords, { w = 1200, h = 1500, lock = 1 } = {}) {
  const kw = (Array.isArray(keywords) ? keywords : String(keywords).split(","))
    .map((k) => encodeURIComponent(k.trim()))
    .filter(Boolean)
    .join(",");
  return `${FLICKR}/${w}/${h}/${kw}?lock=${lock}`;
}

export const CATEGORY_KEYWORDS = {
  Dresses: "dress,fashion",
  Tops: "blouse,style",
  Shoes: "heels,shoes",
  Bags: "handbag,leather",
  Jewelry: "jewelry,gold",
  Watches: "watch,wrist",
  Sunglasses: "sunglasses,fashion",
  Fragrances: "perfume,bottle",
};

export function categoryImage(category, opts = {}) {
  return lifestyle(CATEGORY_KEYWORDS[category] || "fashion", opts);
}

// Curated feature slots used across the site.
export const HERO = {
  primary:
    "https://plus.unsplash.com/premium_photo-1673481601147-ee95199d3896?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  secondary:
    "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGRyZXNzZXN8ZW58MHx8MHx8fDA%3D",
  tertiary:
    "https://cdn.dummyjson.com/product-images/womens-dresses/black-women's-gown/2.webp",
};

export const EDITORIAL = {
  atelier:
    "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&h=1500&q=85&crop=entropy&cs=tinysrgb",
  campaign:
    "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1400&h=900&q=85&crop=faces,entropy&cs=tinysrgb",
  detail:
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&h=1200&q=85&crop=entropy&cs=tinysrgb",
  lookbook:
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&h=1500&q=85&crop=faces,entropy&cs=tinysrgb",
};

export const CTA_BG = lifestyle("fashion,boutique,interior", {
  w: 1600,
  h: 900,
  lock: 9,
});

export const TESTIMONIAL_AVATARS = [
  lifestyle("portrait,woman,face", { w: 200, h: 200, lock: 101 }),
  lifestyle("portrait,man,face", { w: 200, h: 200, lock: 102 }),
  lifestyle("portrait,woman,smile", { w: 200, h: 200, lock: 103 }),
];
